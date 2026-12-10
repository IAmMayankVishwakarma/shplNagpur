import { notFound } from "next/navigation";
import MigratedPage, { findMigrationItem } from "../../../components/MigratedPage";
import { projectRoutes } from "../../../data/migratedRoutes";

export function generateStaticParams() {
  return projectRoutes.map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const item = findMigrationItem("project", params.slug);
  if (!item) return {};
  const path = `/project/${params.slug}/`;
  const title = item.meta?._yoast_wpseo_title || item.title;
  const description = item.meta?._yoast_wpseo_metadesc || item.title;
  return { title, description, alternates: { canonical: `https://shplnagpur.com${path}` }, openGraph: { title, description, url: `https://shplnagpur.com${path}`, type: "website" } };
}

export default function ProjectPage({ params }) {
  const item = findMigrationItem("project", params.slug);
  if (!item) notFound();
  return <MigratedPage item={item} kind="SHPL Projects" />;
}
