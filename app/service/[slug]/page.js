import { notFound } from "next/navigation";
import Link from "next/link";
import MigratedPage, { findMigrationItem } from "../../../components/MigratedPage";
import { serviceRoutes } from "../../../data/migratedRoutes";
import { pageMetadata } from "../../../data/seo";
import { reconstructedPages } from "../../../data/reconstructedPages";

export function generateStaticParams() {
  return serviceRoutes.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  params = await params;
  const item = findMigrationItem("service", params.slug);
  if (!item) return {};
  const path = `/service/${params.slug}/`;
  const reconstructed = reconstructedPages[params.slug];
  const metadata = pageMetadata(item, path);
  if (!reconstructed) return metadata;
  return {
    ...metadata,
    title: reconstructed.seoTitle,
    description: reconstructed.description,
    openGraph: {
      ...metadata.openGraph,
      title: reconstructed.seoTitle,
      description: reconstructed.description,
      images: [{ url: `https://shplnagpur.com${reconstructed.image}`, alt: reconstructed.alt }]
    },
    twitter: {
      ...metadata.twitter,
      title: reconstructed.seoTitle,
      description: reconstructed.description,
      images: [`https://shplnagpur.com${reconstructed.image}`]
    }
  };
}

export default async function ServicePage({ params }) {
  params = await params;
  const item = findMigrationItem("service", params.slug);
  if (!item) notFound();
  const reconstructed = reconstructedPages[params.slug];
  return (
    <MigratedPage
      item={item}
      kind="Our Services"
      featuredImage={reconstructed ? { src: reconstructed.image, alt: reconstructed.alt } : null}
    >
      {reconstructed?.description ? (
        <p className="lead-narrow">{reconstructed.description}</p>
      ) : null}
      <p className="lead-narrow">
        <Link href="/contact-us/">Contact SHPL</Link> for inquiries about this service.
      </p>
    </MigratedPage>
  );
}
