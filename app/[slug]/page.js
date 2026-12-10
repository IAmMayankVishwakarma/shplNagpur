import { notFound } from "next/navigation";
import MigratedPage, { findPageItem } from "../../components/MigratedPage";
import { mainRoutes, blogRoutes } from "../../data/migratedRoutes";
import { pageMetadata } from "../../data/seo";
import ContactForm from "../../components/ContactForm";
import { featuredImages } from "../../data/featuredImages";

export function generateStaticParams() {
  return [...mainRoutes, ...blogRoutes].map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const item = findPageItem(params.slug);
  if (!item) return {};
  const path = `/${params.slug}/`;
  return pageMetadata(item, path, blogRoutes.includes(params.slug) ? "article" : "website");
}

export default function DynamicPage({ params }) {
  if (![...mainRoutes, ...blogRoutes].includes(params.slug)) notFound();
  const item = findPageItem(params.slug);
  if (!item) notFound();
  return (
    <MigratedPage
      item={item}
      kind={blogRoutes.includes(params.slug) ? "SHPL Journal" : "SHPL Care Network"}
      featuredImage={featuredImages[params.slug]}
    >
      {params.slug === "contact-us" ? <ContactForm /> : null}
    </MigratedPage>
  );
}
