import migrationData from "../migration-data.json";
import sanitizeHtml from "sanitize-html";
import Navbar from "./Navbar";
import Footer from "./Footer";
import site from "../content/siteContent";

function cleanBody(body = "") {
  const cleaned = body
    .replace(/https?:\/\/shplnagpur\.com\/wp-content\/uploads\//g, "/uploads/")
    .replace(/https?:\/\/www\.shplnagpur\.com\/wp-content\/uploads\//g, "/uploads/");
  return sanitizeHtml(cleaned, {
    allowedTags: [
      "p", "br", "strong", "em", "b", "i", "u", "s", "blockquote",
      "h1", "h2", "h3", "h4", "h5", "h6",
      "ul", "ol", "li", "dl", "dt", "dd",
      "a", "img", "figure", "figcaption",
      "table", "thead", "tbody", "tfoot", "tr", "th", "td",
      "div", "section", "article", "header", "footer", "main", "span",
      "pre", "code", "hr", "iframe"
    ],
    allowedAttributes: {
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      iframe: ["src", "title", "width", "height", "loading", "allowfullscreen", "referrerpolicy"],
      "*": ["class", "id"]
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowProtocolRelative: false,
    transformTags: {
      a: (tagName, attribs) => {
        const external = /^https?:\/\//i.test(attribs.href || "");
        if (external) {
          attribs.target = "_blank";
          attribs.rel = "noopener noreferrer";
        }
        return { tagName, attribs };
      },
      iframe: (tagName, attribs) => {
        const allowed = /^https:\/\/www\.google\.com\/maps\/embed\//.test(attribs.src || "");
        return allowed ? { tagName, attribs } : { tagName: "span", attribs: {} };
      }
    }
  });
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
