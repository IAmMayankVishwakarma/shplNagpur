import { notFound } from "next/navigation";
import MigratedPage, { findMigrationItem } from "../../../components/MigratedPage";
import { projectRoutes } from "../../../data/migratedRoutes";
import { pageMetadata } from "../../../data/seo";

export function generateStaticParams() {
  return projectRoutes.map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const item = findMigrationItem("project", params.slug);
  if (!item) return {};
  const path = `/project/${params.slug}/`;
  return pageMetadata(item, path);
}

export default function ProjectPage({ params }) {
  const item = findMigrationItem("project", params.slug);
  if (!item) notFound();
  return <MigratedPage item={item} kind="SHPL Projects" />;
}
