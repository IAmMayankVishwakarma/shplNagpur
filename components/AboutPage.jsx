import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import site from "../content/siteContent";

const leaders = [
  {
    name: "Dr. Prakash Khetan",
    role: "Chairman",
    image: "/uploads/2025/07/Dr.-Prakash-Khetan.webp",
    href: "/dr-prakash-khetan/"
  },
  {
    name: "Dr. Shravan Khetn",
    role: "Director",
    image: "/uploads/2025/07/Dr.-Shravan-Khetn.webp",
    href: "/dr-shravan-khetan/"
  },
  {
    name: "Mrs. Nupur Khetan",
    role: "Director, Matchbox Design Studio",
    image: "/uploads/2025/07/Nupur-Khetan.webp",
    href: "/nupur-khetan/"
  }
];

export default function AboutPage() {
  return (
    <>
      <Navbar data={site} />
      <main>
        <section className="page-banner">
          <div className="container position-relative">
            <span className="since-chip">About SHPL Care Network</span>
            <h1>Redefining Innovation with Vision and Dedication</h1>
          </div>
        </section>

        <section className="migrated-content-section">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <Image
                  src="/uploads/2025/07/About-Page-img.jpg"
                  alt="SHPL hospital and healthcare team representing innovation and vision"
                  width={768}
                  height={759}
                  className="img-fluid rounded-4"
                  priority
                />
              </div>
              <div className="col-lg-6">
                <p className="fs-5">
                  Founded on April 2, 2004, the SHPL Group has consistently worked towards transforming lives through its diverse services in healthcare, management consultancy, pharmacy, hospitality, and more. Driven by a commitment to excellence, the group has built a strong foundation of trust and innovation across all its ventures.
                </p>
                <p className="fs-5">
                  From delivering advanced medical care at Shravan Multispeciality Hospital &amp; Kidney Institute to enhancing everyday convenience with Neevarran Laundry Easy, SHPL Group continues to make a meaningful impact across communities and industries—guided by purpose, passion, and progress.
                </p>
                <Link className="btn btn-shpl mt-2" href="/contact-us/">Contact us</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section-sage">
          <div className="container">
            <div className="text-center mb-5">
              <span className="since-chip">Our Leadership</span>
              <h2 className="section-title mx-auto mt-3">One Team One Vision</h2>
              <p className="lead-narrow mx-auto">
                We are a dedicated team working with a shared purpose to enhance human life. Guided by visionary leadership and driven by expertise, we are committed to delivering excellence and making a meaningful impact in the communities we serve.
              </p>
            </div>
            <div className="row g-4 justify-content-center">
              {leaders.map((leader) => (
                <div className="col-md-6 col-lg-4" key={leader.name}>
                  <article className="glass-card h-100 text-center">
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      width={291}
                      height={300}
                      className="rounded-4 mb-4"
                      style={{ width: "100%", height: "280px", objectFit: "cover", objectPosition: "top" }}
                    />
                    <p className="text-success fw-semibold mb-2">{leader.role}</p>
                    <h3 className="h4">{leader.name}</h3>
                    <Link href={leader.href} className="btn btn-shpl mt-2">
                      Know More <ArrowRight size={16} className="ms-1" />
                    </Link>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="container text-center">
            <span className="since-chip">Healthcare Management</span>
            <h2 className="section-title mx-auto mt-3">Leading Healthcare Consulting Services in India</h2>
            <p className="lead-narrow mx-auto">
              SHPL Management Consultancy supports healthcare organizations with strategic guidance and operational expertise.
            </p>
            <Link href="/shpl-management-consultancy/" className="btn btn-shpl mt-2">
              Explore our services
            </Link>
          </div>
        </section>
      </main>
      <Footer data={site} />
    </>
  );
}
