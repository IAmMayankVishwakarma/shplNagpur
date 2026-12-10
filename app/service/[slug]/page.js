import { notFound } from "next/navigation";
import MigratedPage, { findMigrationItem } from "../../../components/MigratedPage";
import { serviceRoutes } from "../../../data/migratedRoutes";

export function generateStaticParams() {
  return serviceRoutes.map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const item = findMigrationItem("service", params.slug);
  if (!item) return {};
  const path = `/service/${params.slug}/`;
  const title = item.meta?._yoast_wpseo_title || item.title;
  const description = item.meta?._yoast_wpseo_metadesc || item.title;
  return { title, description, alternates: { canonical: `https://shplnagpur.com${path}` }, openGraph: { title, description, url: `https://shplnagpur.com${path}`, type: "website" } };
}

export default function ServicePage({ params }) {
  const item = findMigrationItem("service", params.slug);
  if (!item) notFound();
  return <MigratedPage item={item} kind="Our Services" />;
}
