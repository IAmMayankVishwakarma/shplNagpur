import { notFound } from "next/navigation";
import MigratedPage, { findPageItem } from "../../components/MigratedPage";
import { mainRoutes, blogRoutes } from "../../data/migratedRoutes";

export function generateStaticParams() {
  return [...mainRoutes, ...blogRoutes].map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const item = findPageItem(params.slug);
  if (!item) return {};
  const path = `/${params.slug}/`;
  const title = item.meta?._yoast_wpseo_title || item.title;
  const description = item.meta?._yoast_wpseo_metadesc || item.title;
  return {
    title,
    description,
    alternates: { canonical: `https://shplnagpur.com${path}` },
    openGraph: { title, description, url: `https://shplnagpur.com${path}`, type: blogRoutes.includes(params.slug) ? "article" : "website" }
  };
}

export default function DynamicPage({ params }) {
  if (![...mainRoutes, ...blogRoutes].includes(params.slug)) notFound();
  const item = findPageItem(params.slug);
  if (!item) notFound();
  return <MigratedPage item={item} kind={blogRoutes.includes(params.slug) ? "SHPL Journal" : "SHPL Care Network"} />;
}
