import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+()\d\s-]{7,20}$/;
const requestTimes = new Map();

export async function POST(request) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const company = typeof body.company === "string" ? body.company.trim() : "";
    const startedAt = Number(body.startedAt);

    if (company) return NextResponse.json({ error: "Submission rejected." }, { status: 400 });
    if (Number.isFinite(startedAt) && Date.now() - startedAt < 3000) {
      return NextResponse.json({ error: "Please review your message and submit again." }, { status: 400 });
    }
    if (name.length < 2 || name.length > 100) return NextResponse.json({ error: "Please enter a valid name." }, { status: 400 });
    if (!emailPattern.test(email) || email.length > 254) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    if (phone && (!phonePattern.test(phone) || phone.length > 20)) return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
    if (subject.length < 2 || subject.length > 200) return NextResponse.json({ error: "Please enter a valid subject." }, { status: 400 });
    if (message.length > 2000) return NextResponse.json({ error: "Message must be 2000 characters or fewer." }, { status: 400 });

    const forwarded = request.headers.get("x-forwarded-for") || "unknown";
    const ip = forwarded.split(",")[0].trim();
    const now = Date.now();
    const recent = (requestTimes.get(ip) || []).filter((time) => now - time < 15 * 60 * 1000);
    if (recent.length >= 5) return NextResponse.json({ error: "Too many submissions. Please try again later." }, { status: 429 });
    recent.push(now);
    requestTimes.set(ip, recent);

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
    if (!["https:"].includes(url.protocol)) return NextResponse.json({ error: "Contact delivery configuration is invalid." }, { status: 503 });

    const webhookResponse = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CONTACT_FORM_WEBHOOK_TOKEN ? { Authorization: `Bearer ${process.env.CONTACT_FORM_WEBHOOK_TOKEN}` } : {})
      },
      body: JSON.stringify({ name, email, phone, subject, message, source: "https://shplnagpur.com/contact-us/" }),
      signal: AbortSignal.timeout(10000)
    });
    if (!webhookResponse.ok) return NextResponse.json({ error: "Your message could not be delivered. Please try later." }, { status: 502 });

    return NextResponse.json({ message: "Thank you. Your message has been submitted." });
  } catch (error) {
    if (error instanceof SyntaxError) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    return NextResponse.json({ error: "An unexpected error occurred." }, { status: 500 });
  }
}
