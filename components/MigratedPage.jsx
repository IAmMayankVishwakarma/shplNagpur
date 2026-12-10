import migrationData from "../migration-data.json";
import Navbar from "./Navbar";
import Footer from "./Footer";
import site from "../content/siteContent";

function cleanBody(body = "") {
  return body
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<form[\s\S]*?<\/form>/gi, "")
    .replace(/https?:\/\/shplnagpur\.com\/wp-content\/uploads\//g, "/uploads/")
    .replace(/https?:\/\/www\.shplnagpur\.com\/wp-content\/uploads\//g, "/uploads/");
}

export function findMigrationItem(type, slug) {
  const clean = migrationData.replace ? migrationData : migrationData;
  return clean.find((item) => item.type === type && item.slug === slug);
}

export function findPageItem(slug) {
  return migrationData.find((item) => (item.type === "page" || item.type === "post") && item.slug === slug);
}

function firstLocalImage(item) {
  if (!item) return null;
  const sources = `${item.body || ""}${item.meta?._elementor_data || ""}`;
  const match = sources.match(/https?:\/\/(?:www\.)?shplnagpur\.com\/wp-content\/uploads\/[^"'\\<\s]+/);
  if (!match) return null;
  return match[0].replace(/https?:\/\/(?:www\.)?shplnagpur\.com\/wp-content\/uploads\//, "/uploads/");
}

export default function MigratedPage({ item, kind = "Page", children }) {
  if (!item) return null;
  const image = firstLocalImage(item);
  return (
    <>
      <Navbar data={site} />
      <main>
        <section className="page-banner">
          {image ? <div className="page-banner-image" style={{ backgroundImage: `url("${image}")` }} /> : null}
          <div className="container position-relative">
            <span className="since-chip">{kind}</span>
            <h1>{item.title}</h1>
          </div>
        </section>
        <section className="migrated-content-section">
          <div className="container">
            {children}
            {item.body ? (
              <article className="migrated-content" dangerouslySetInnerHTML={{ __html: cleanBody(item.body) }} />
            ) : null}
          </div>
        </section>
      </main>
      <Footer data={site} />
    </>
  );
}
