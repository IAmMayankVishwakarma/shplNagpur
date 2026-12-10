function cleanText(value = "") {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, "\"")
    .replace(/&#8211;|&ndash;/gi, "-")
    .replace(/&#8217;|&rsquo;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function contentDescription(item) {
  const metaDescription = item?.meta?._yoast_wpseo_metadesc?.trim();
  if (metaDescription) return metaDescription.slice(0, 160);

  const bodyText = cleanText(item?.body || "");
  if (bodyText) return bodyText.slice(0, 157).replace(/\s+\S*$/, "").trim() + (bodyText.length > 157 ? "…" : "");

  return "Explore healthcare, wellness and professional services from SHPL Care Network.";
}

export function pageMetadata(item, path, type = "website") {
  if (!item) return {};
  const title = item.meta?._yoast_wpseo_title?.trim() || item.title;
  const description = contentDescription(item);
  const url = `https://shplnagpur.com${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type,
      siteName: "SHPL Care Network",
      images: ["/SHPL-Black-Logo.webp"]
    },
    twitter: {
      card: "summary",
      title,
      description
    },
    robots: { index: true, follow: true }
  };
}
