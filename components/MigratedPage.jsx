import migrationData from "../migration-data.json";
import sanitizeHtml from "sanitize-html";
import Image from "next/image";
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

function elementorFallback(item) {
  if (!item?.meta?._elementor_data) return { text: "", images: [] };
  let data;
  try {
    data = JSON.parse(item.meta._elementor_data);
  } catch {
    return { text: "", images: [] };
  }

  const textValues = [];
  const images = [];
  const seenText = new Set();
  const seenImages = new Set();
  const textKeys = /(title|heading|description|text|content|caption|subtitle|label|name)$/i;

  const walk = (value, parentKey = "") => {
    if (typeof value === "string") {
      const clean = value.replace(/<[^>]*>/g, " ").replace(/&nbsp;|&#160;/gi, " ").replace(/\s+/g, " ").trim();
      if (textKeys.test(parentKey) && clean.length >= 3 && clean.length <= 800) {
        const key = clean.toLowerCase();
        if (!seenText.has(key)) {
          seenText.add(key);
          textValues.push(clean);
        }
      }
      if (/^https?:\/\/(?:www\.)?shplnagpur\.com\/wp-content\/uploads\//i.test(value)) {
        const local = value.replace(/^https?:\/\/(?:www\.)?shplnagpur\.com\/wp-content\/uploads\//i, "/uploads/");
        if (!seenImages.has(local)) {
          seenImages.add(local);
          images.push({ src: local, alt: clean || item.title });
        }
      }
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((entry) => walk(entry, parentKey));
      return;
    }
    if (value && typeof value === "object") {
      Object.entries(value).forEach(([key, entry]) => walk(entry, key));
    }
  };
  walk(data);

  const text = textValues
    .slice(0, 40)
    .map((value) => `<p>${sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })}</p>`)
    .join("");
  return { text, images };
}

export default function MigratedPage({ item, kind = "Page", children, featuredImage }) {
  if (!item) return null;
  const image = firstLocalImage(item);
  const fallback = elementorFallback(item);
  const sanitizedBody = item.body ? cleanBody(item.body) : fallback.text;
  return (
    <>
      <Navbar data={site} />
      <main>
        <section className="page-banner">
          {(featuredImage?.src || image) ? (
            <Image
              className="page-banner-image"
              src={featuredImage?.src || image}
              alt={featuredImage?.alt || ""}
              fill
              sizes="(max-width: 768px) 100vw, 1920px"
            />
          ) : null}
          <div className="container position-relative">
            <span className="since-chip">{kind}</span>
            <h1>{item.title}</h1>
          </div>
        </section>
        <section className="migrated-content-section">
          <div className="container">
            {children}
            {sanitizedBody ? (
              <article className="migrated-content" dangerouslySetInnerHTML={{ __html: sanitizedBody }} />
            ) : null}
            {fallback.images.length ? (
              <div className="row g-3 mt-3" aria-label="Page image gallery">
                {fallback.images.slice(0, 12).map((imageItem) => (
                  <div className="col-6 col-md-4" key={imageItem.src}>
                    {/* Native img preserves source dimensions and source alt context. */}
                    <img className="img-fluid rounded" src={imageItem.src} alt={imageItem.alt} loading="lazy" />
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      </main>
      <Footer data={site} />
    </>
  );
}
