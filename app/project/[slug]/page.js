import { notFound } from "next/navigation";
import MigratedPage, { findMigrationItem } from "../../../components/MigratedPage";
import { projectRoutes } from "../../../data/migratedRoutes";
import { pageMetadata } from "../../../data/seo";
import { reconstructedPages } from "../../../data/reconstructedPages";
import Link from "next/link";

export function generateStaticParams() {
  return projectRoutes.map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const item = findMigrationItem("project", params.slug);
  if (!item) return {};
  const path = `/project/${params.slug}/`;
  const reconstructed = reconstructedPages[params.slug];
  const metadata = pageMetadata(item, path);
  if (!reconstructed) return metadata;
  const description = `${item.title} - SHPL Care Network.`;
  const title = `${item.title} - SHPL Care Network`;
  return {
    ...metadata,
    title,
    description,
    openGraph: {
      ...metadata.openGraph,
      title,
      description,
      images: [{ url: `https://shplnagpur.com${reconstructed.image}`, alt: reconstructed.alt }]
    },
    twitter: {
      ...metadata.twitter,
      title,
      description,
      images: [`https://shplnagpur.com${reconstructed.image}`]
    }
  };
}

export default function ProjectPage({ params }) {
  const item = findMigrationItem("project", params.slug);
  if (!item) notFound();
  const reconstructed = reconstructedPages[params.slug];
  return (
    <MigratedPage
      item={item}
      kind="SHPL Projects"
      featuredImage={reconstructed ? { src: reconstructed.image, alt: reconstructed.alt } : null}
    >
      <p className="lead-narrow">
        <Link href="/neevarran-laundry/">View Neevarran Laundry</Link> or <Link href="/contact-us/">contact SHPL</Link>.
      </p>
    </MigratedPage>
  );
}
