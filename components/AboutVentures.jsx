"use client";
import Link from "next/link";
import { Target, Eye, Sparkles, HeartHandshake } from "lucide-react";

export default function AboutVentures({ data }) {
  const a = data.about;
  return (
    <section id="about">
      <div className="container">
        <div className="row g-5 align-items-start mb-5">
          <div className="col-lg-5">
            <span className="since-chip mb-3">SHPL Care Network</span>
            <h2 className="section-title">Innovation with Purpose.<br />Dedication with Impact.</h2>
          </div>
          <div className="col-lg-7">
            {a.intro.map((paragraph) => <p className="fs-5 lead-narrow" key={paragraph}>{paragraph}</p>)}
          </div>
        </div>

        <div className="mb-5">
          <p className="text-success fw-semibold mb-2">Our Guiding Principles</p>
          <h2 className="section-title mb-4">Mission, Vision, and Values</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="glass-card h-100" style={{ background: "var(--shpl-sage)" }}>
                <Target className="text-success mb-3" />
                <h3 className="h4">Our Mission</h3>
                <p>{a.mission}</p>
                <Link href="/service/our-mission/">Read the full mission</Link>
              </div>
            </div>
            <div className="col-md-4">
              <div className="glass-card h-100" style={{ background: "var(--shpl-sage)" }}>
                <HeartHandshake className="text-success mb-3" />
                <h3 className="h4">Our Values</h3>
                <p>{a.values}</p>
                <Link href="/service/our-values/">Read our core values</Link>
              </div>
            </div>
            <div className="col-md-4">
              <div className="glass-card h-100" style={{ background: "var(--shpl-sage)" }}>
                <Eye className="text-success mb-3" />
                <h3 className="h4">Our Vision</h3>
                <p>{a.vision}</p>
                <Link href="/service/our-vision/">Read the full vision</Link>
              </div>
            </div>
          </div>
        </div>

        <h3 className="h4 mb-3">Our Esteemed Clients</h3>
        <p className="lead-narrow mb-4">Building Trusted Partnerships Across Healthcare Industries</p>
        <div className="row g-3 mb-5">
          {a.clients.map((c) => (
            <div className="col-6 col-md-3" key={c}>
              <div className="logo-slot">{c}</div>
            </div>
          ))}
        </div>

        <h3 className="h2 mb-4">Discover our Latest Blogs &amp; Updates</h3>
        <div className="row g-4 mb-5">
          {data.blogs.map((blog) => (
            <div className="col-md-4" key={blog.href}>
              <article className="blog-card h-100">
                <h4 className="h5"><Link href={blog.href}>{blog.title}</Link></h4>
                <Link className="btn btn-shpl mt-3" href={blog.href}>Read Article</Link>
              </article>
            </div>
          ))}
        </div>

        <h3 className="h2 mb-4">Coming next</h3>
        <div className="row g-4 mb-5">
          {data.upcoming.map((u) => (
            <div className="col-md-6" key={u.name}>
              <div className="glass-card h-100" style={{ background: "var(--shpl-sage)" }}>
                <Sparkles className="text-success mb-2" size={22} />
                <h4 className="h5">{u.name}</h4>
                <p className="mb-0">{u.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="v-panel" id="contact">
          <div className="row align-items-center g-4">
            <div className="col-lg-8">
              <h2 className="h2">Get in Touch with SHPL Group</h2>
              <p className="lead-narrow mb-0">If you have any inquiries or need more information about SHPL Group of Networks, our businesses, or services, feel free to reach out to us. Our team is always ready to assist you.</p>
            </div>
            <div className="col-lg-4">
              <p className="mb-2"><strong>Phone:</strong> <a href={`tel:${data.brand.phone}`}>{data.brand.phone}</a></p>
              <p className="mb-3"><strong>Email:</strong> <a href={`mailto:${data.brand.email}`}>{data.brand.email}</a></p>
              <Link className="btn btn-shpl" href="/contact-us/">Contact Us</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
