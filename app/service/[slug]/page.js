import { notFound } from "next/navigation";
import MigratedPage, { findMigrationItem } from "../../../components/MigratedPage";
import { serviceRoutes } from "../../../data/migratedRoutes";
import { pageMetadata } from "../../../data/seo";

export function generateStaticParams() {
  return serviceRoutes.map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const item = findMigrationItem("service", params.slug);
  if (!item) return {};
  const path = `/service/${params.slug}/`;
  return pageMetadata(item, path);
}

export default function ServicePage({ params }) {
  const item = findMigrationItem("service", params.slug);
  if (!item) notFound();
  return <MigratedPage item={item} kind="Our Services" />;
}
