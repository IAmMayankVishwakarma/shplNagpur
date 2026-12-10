import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+()\d\s-]{7,20}$/;
const inMemoryRequestTimes = new Map();
const MAX_BODY_BYTES = 16 * 1024;

function getClientIp(request) {
  if (process.env.CONTACT_FORM_TRUST_PROXY !== "true") {
    return `untrusted-${randomUUID()}`;
  }
  return (request.headers.get("cf-connecting-ip")
    || request.headers.get("x-real-ip")
    || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || "unknown").trim();
}

function getWebhookAllowlist() {
  return (process.env.CONTACT_FORM_WEBHOOK_HOSTS || "")
    .split(",")
    .map((host) => host.trim().toLowerCase())
    .filter(Boolean);
}

export async function POST(request) {
  try {
    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Request is too large." }, { status: 413 });
    }
    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Request is too large." }, { status: 413 });
    }
    let body;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const company = typeof body.company === "string" ? body.company.trim() : "";
    const startedAt = Number(body.startedAt);

    if (company) return NextResponse.json({ error: "Submission rejected." }, { status: 400 });
    if (!Number.isSafeInteger(startedAt) || startedAt < 1 || startedAt > Date.now()) {
      return NextResponse.json({ error: "Invalid submission timestamp." }, { status: 400 });
    }
    if (Date.now() - startedAt < 3000) {
      return NextResponse.json({ error: "Please review your message and submit again." }, { status: 400 });
    }
    if (Date.now() - startedAt > 60 * 60 * 1000) {
      return NextResponse.json({ error: "Submission expired. Please reload the form." }, { status: 400 });
    }
    if (name.length < 2 || name.length > 100) return NextResponse.json({ error: "Please enter a valid name." }, { status: 400 });
    if (!emailPattern.test(email) || email.length > 254) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    if (phone && (!phonePattern.test(phone) || phone.length > 20)) return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
    if (subject.length < 2 || subject.length > 200) return NextResponse.json({ error: "Please enter a valid subject." }, { status: 400 });
    if (message.length < 10) return NextResponse.json({ error: "Please enter a meaningful message." }, { status: 400 });
    if (message.length > 2000) return NextResponse.json({ error: "Message must be 2000 characters or fewer." }, { status: 400 });

    const ip = getClientIp(request);
    const now = Date.now();
    const recent = (inMemoryRequestTimes.get(ip) || []).filter((time) => now - time < 15 * 60 * 1000);
    if (recent.length >= 5) return NextResponse.json({ error: "Too many submissions. Please try again later." }, { status: 429 });
    recent.push(now);
    inMemoryRequestTimes.set(ip, recent);

    const webhookUrl = process.env.CONTACT_FORM_WEBHOOK_URL;
    if (!webhookUrl) {
      return NextResponse.json({
        error: "Contact delivery is not configured. Set CONTACT_FORM_WEBHOOK_URL on the server."
      }, { status: 503 });
    }

    let url;
    try {
      url = new URL(webhookUrl);
    } catch {
      return NextResponse.json({ error: "Contact delivery configuration is invalid." }, { status: 503 });
    }
    if (url.protocol !== "https:"
      || url.port
      || url.username
      || url.password
      || url.hash
      || url.search) {
      return NextResponse.json({ error: "Contact delivery configuration is invalid." }, { status: 503 });
    }
    const allowlist = getWebhookAllowlist();
    if (!allowlist.length || !allowlist.includes(url.hostname.toLowerCase())) {
      return NextResponse.json({ error: "Contact delivery configuration is invalid." }, { status: 503 });
    }

    const webhookResponse = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CONTACT_FORM_WEBHOOK_TOKEN ? { Authorization: `Bearer ${process.env.CONTACT_FORM_WEBHOOK_TOKEN}` } : {})
      },
      body: JSON.stringify({ name, email, phone, subject, message, source: "https://shplnagpur.com/contact-us/" }),
      redirect: "manual",
      signal: AbortSignal.timeout(8000)
    });
    if (!webhookResponse.ok) return NextResponse.json({ error: "Your message could not be delivered. Please try later." }, { status: 502 });

    return NextResponse.json({ message: "Thank you. Your message has been submitted." });
  } catch (error) {
    if (error instanceof SyntaxError) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    return NextResponse.json({ error: "An unexpected error occurred." }, { status: 500 });
  }
}
