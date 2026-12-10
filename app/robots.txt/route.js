export function GET() {
  return new Response("User-agent: *\nAllow: /\n\nSitemap: https://shplnagpur.com/sitemap.xml\n", { headers: { "Content-Type": "text/plain" } });
}
