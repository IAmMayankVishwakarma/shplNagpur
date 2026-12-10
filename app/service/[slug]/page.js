import { notFound } from "next/navigation";
import Link from "next/link";
import MigratedPage, { findMigrationItem } from "../../../components/MigratedPage";
import { serviceRoutes } from "../../../data/migratedRoutes";
import { pageMetadata } from "../../../data/seo";
import { reconstructedPages } from "../../../data/reconstructedPages";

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
  const reconstructed = reconstructedPages[params.slug];
  return (
    <MigratedPage
      item={item}
      kind="Our Services"
      featuredImage={reconstructed ? { src: reconstructed.image, alt: reconstructed.alt } : null}
    >
      <p className="lead-narrow">
        <Link href="/contact-us/">Contact SHPL</Link> for inquiries about this service.
      </p>
    </MigratedPage>
  );
}
