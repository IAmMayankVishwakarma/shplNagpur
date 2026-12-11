import { notFound } from "next/navigation";
import MigratedPage, { findPageItem } from "../../components/MigratedPage";
import { mainRoutes, blogRoutes } from "../../data/migratedRoutes";
import { pageMetadata } from "../../data/seo";
import ContactForm from "../../components/ContactForm";
import { featuredImages } from "../../data/featuredImages";

export function generateStaticParams() {
  return [...mainRoutes.filter((slug) => !["about", "careers", "faqs", "kidney-care-hospital-nagpur", "pugalia-nursing-home", "kpk-medical-agency-pharmacy", "shpl-management-consultancy"].includes(slug)), ...blogRoutes]
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  params = await params;
  const item = findPageItem(params.slug);
  if (!item) return {};
  const path = `/${params.slug}/`;
  return pageMetadata(item, path, blogRoutes.includes(params.slug) ? "article" : "website");
}

export default async function DynamicPage({ params }) {
  params = await params;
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
