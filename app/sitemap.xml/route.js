import { mainRoutes, blogRoutes, serviceRoutes, projectRoutes } from "../../data/migratedRoutes";

export function GET() {
  const urls = ["/", "/blog/", ...mainRoutes.map((s) => `/${s}/`), ...blogRoutes.map((s) => `/${s}/`), ...serviceRoutes.map((s) => `/service/${s}/`), ...projectRoutes.map((s) => `/project/${s}/`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((path) => `<url><loc>https://shplnagpur.com${path}</loc></url>`).join("")}</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
