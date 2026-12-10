import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import migrationData from "../../migration-data.json";
import site from "../../content/siteContent";
import { blogRoutes } from "../../data/migratedRoutes";
import Link from "next/link";
import { featuredImages } from "../../data/featuredImages";

export const metadata = {
  title: "Healthcare Insights & News | SHPL Care Network",
  description: "Read SHPL Care Network articles on healthcare strategy, hospital leadership, workforce, wellness and community care.",
  alternates: { canonical: "https://shplnagpur.com/blog/" },
  openGraph: {
    title: "Healthcare Insights & News | SHPL Care Network",
    description: "Read SHPL Care Network articles on healthcare strategy, hospital leadership, workforce, wellness and community care.",
    url: "https://shplnagpur.com/blog/",
    type: "website",
    siteName: "SHPL Care Network",
    images: ["/SHPL-Black-Logo.webp"]
  },
  twitter: {
    card: "summary",
    title: "Healthcare Insights & News | SHPL Care Network",
    description: "Read SHPL Care Network articles on healthcare strategy, hospital leadership, workforce, wellness and community care."
  },
  robots: { index: true, follow: true }
};

export default function BlogPage() {
  const posts = blogRoutes.map((slug) => migrationData.find((item) => item.type === "post" && item.slug === slug)).filter(Boolean);
  return (
    <>
      <Navbar data={site} />
      <main>
        <section className="page-banner"><div className="container position-relative"><span className="since-chip">SHPL Journal</span><h1>Healthcare Insights</h1></div></section>
        <section className="migrated-content-section"><div className="container">
          <div className="row g-4">
            {posts.map((post) => (
              <div className="col-md-6 col-lg-4" key={post.slug}>
                <article className="blog-card h-100">
                  {featuredImages[post.slug] ? (
                    <Link className="blog-card-image" href={`/${post.slug}/`} aria-label={`Read ${post.title}`}>
                      <img src={featuredImages[post.slug].src} alt={featuredImages[post.slug].alt} loading="lazy" />
                    </Link>
                  ) : null}
                  <h2 className="h4"><Link href={`/${post.slug}/`}>{post.title}</Link></h2>
                  <p>{post.meta?._yoast_wpseo_metadesc || "Read this article from SHPL Care Network."}</p>
                  <a className="btn btn-shpl" href={`/${post.slug}/`}>Read Article</a>
                </article>
              </div>
            ))}
          </div>
        </div></section>
      </main>
      <Footer data={site} />
    </>
  );
}
