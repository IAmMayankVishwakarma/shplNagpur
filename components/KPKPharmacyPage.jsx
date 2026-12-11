import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  Clock3,
  ClipboardCheck,
  HeartPulse,
  MessageCircle,
  PackageCheck,
  Pill,
  ShieldCheck,
  Stethoscope
} from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import KPKPartnerForm from "./KPKPartnerForm";
import site from "../content/siteContent";

const kpkSite = {
  ...site,
  brand: {
    ...site.brand,
    phone: "+91 8600174147",
    email: "kpk@shplnagpur.com",
    hours: "Open 24 hours"
  }
};

const features = [
  {
    title: "Dedicated Resource",
    text: "Our experienced chemists ensure sales and operations are completely taken care of.",
    icon: Stethoscope
  },
  {
    title: "Comprehensive Setup at Your Hospital",
    text: "We ensure complete curation and maintenance of the pharmacy at your setup.",
    icon: PackageCheck
  }
];

const services = [
  { title: "Stock Maintenance", text: "Our inventory management helps keep your pharmacy well-stocked with essential items.", icon: Boxes },
  { title: "Broad Inventory", text: "A comprehensive range of medicines, surgical supplies, and wellness essentials in one place.", icon: PackageCheck },
  { title: "24×7 Assistance", text: "Round-the-clock pharmacy service to support patients and customers.", icon: Clock3 },
  { title: "Medication Safety", text: "Prescription reviews help check accuracy and identify potential interactions or allergy concerns.", icon: ShieldCheck },
  { title: "Patient Counseling", text: "Patients receive information about their medicines, how to take them, possible side effects, and interactions.", icon: MessageCircle },
  { title: "Collaboration with Healthcare Professionals", text: "We work with doctors, nurses, and other healthcare professionals to support coordinated patient care.", icon: Stethoscope },
  { title: "Over-the-Counter Recommendations", text: "We help customers identify appropriate over-the-counter options for common needs.", icon: Pill },
  { title: "Health Promotion", text: "We promote healthy lifestyle behaviors and work to prevent diseases through education and support.", icon: HeartPulse },
  { title: "Record Keeping", text: "We maintain accurate and secure records to support continuity of care and compliance.", icon: ClipboardCheck }
];

const partnershipBenefits = [
  "Reliable access to medicines, health essentials, and emergency healthcare services",
  "24/7 service with fast and hassle-free operations",
  "Expanding presence with 100+ stores and growing across major cities",
  "Comprehensive support and business growth opportunities"
];

const locations = [
  {
    name: "Nandanvan",
    address: "Plot No. 239, At Shravan Hospital And Kidney Institute, Nandanvan Main Rd, New Nandanvan Layout, Nandanvan, Nagpur, Maharashtra 440009."
  },
  {
    name: "Wardhaman Nagar",
    address: "259, First Floor, Shivam Towers, Bhandara Rd, Small Factory Area, Wardhaman Nagar Colony, Nagpur, Maharashtra 440008."
  }
];

export default function KPKPharmacyPage() {
  return (
    <>
      <Navbar data={kpkSite} />
      <main>
        <section className="kpk-hero">
          <div className="container">
            <div className="kpk-hero-copy">
              <span className="since-chip">Open 24 hours</span>
              <h1>KPK Medical Agency Pharmacy</h1>
              <h2>The Support You Can Count On</h2>
              <p>
                We specialize in providing end-to-end pharmacy setup and management solutions for hospitals. From seamless stock management to complete operational oversight, we handle every aspect—allowing hospitals to focus on patient care while we ensure a well-stocked, efficiently managed pharmacy department.
              </p>
              <Link className="btn btn-shpl" href="#services">Explore Our Services</Link>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-5">
                <span className="since-chip">About KPK Pharmacy</span>
                <h2 className="section-title mt-3">End-to-end pharmacy setup and management</h2>
                <p className="lead-narrow">
                  We manage pharmacy operations for hospitals, from stock management through day-to-day operations, so healthcare teams can focus on patient care.
                </p>
                <Link className="btn btn-shpl mt-2" href="#contact-kpk">Contact us</Link>
              </div>
              <div className="col-lg-7">
                <Image
                  src="/uploads/2025/07/KPK-about-image.webp"
                  alt="KPK Medical Agency Pharmacy supporting hospital pharmacy operations"
                  width={768}
                  height={812}
                  className="img-fluid rounded-4 kpk-about-image"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section-sage">
          <div className="container">
            <div className="text-center mb-5">
              <span className="since-chip">Key Features</span>
              <h2 className="section-title mx-auto mt-3">Pharmacy support for your hospital</h2>
            </div>
            <div className="row g-4 justify-content-center">
              {features.map(({ title, text, icon: Icon }) => (
                <div className="col-md-6" key={title}>
                  <article className="glass-card h-100">
                    <Icon className="text-success mb-3" size={34} />
                    <h3 className="h4">{title}</h3>
                    <p className="mb-0">{text}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services">
          <div className="container">
            <div className="text-center mb-5">
              <span className="since-chip">Our Services</span>
              <h2 className="section-title mx-auto mt-3">Curated for your Facility</h2>
            </div>
            <div className="row g-4">
              {services.map(({ title, text, icon: Icon }) => (
                <div className="col-md-6 col-lg-4" key={title}>
                  <article className="v-panel h-100">
                    <div className="v-icon mb-4"><Icon size={28} /></div>
                    <h3 className="h5">{title}</h3>
                    <p className="mb-0">{text}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="kpk-franchise-cta">
          <div className="container">
            <div className="row align-items-center g-4">
              <div className="col-lg-8">
                <span className="since-chip">Need Some Help?</span>
                <h2 className="section-title mt-3">Take Control of Your Time with KPK Pharmacy</h2>
                <p className="fs-5 mb-0">Fast, Reliable, and Convenient Healthcare Services at Your Fingertips</p>
              </div>
              <div className="col-lg-4 text-lg-end">
                <a className="d-block fs-5 fw-semibold mb-3" href="tel:+918600174147">Get In Touch: +91 8600174147</a>
                <Link className="btn btn-shpl" href="#partner">Get a Franchise</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section-sage">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <Image
                  src="/uploads/2025/07/KPK-Banner-section-Image.webp"
                  alt="KPK Pharmacy service and medicine delivery"
                  width={1024}
                  height={282}
                  className="img-fluid rounded-4"
                />
              </div>
              <div className="col-lg-6">
                <span className="since-chip">Why KPK?</span>
                <h2 className="section-title mt-3">We are committed to your convenience</h2>
                <p className="lead-narrow mb-0">
                  We ensure that you don’t have to indulge in the hassle of stocking, managing, and delivering.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-forest">
          <div className="container">
            <h2 className="section-title mx-auto mb-5 text-center">KPK Pharmacy at a Glance</h2>
            <div className="row g-4 text-center">
              {["Fast & Reliable Delivery", "Extensive Product Range", "Satisfied Customers"].map((label) => (
                <div className="col-6 col-lg-4" key={label}>
                  <div className="stat-num">0+</div>
                  <p className="mt-2 mb-0">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="container text-center">
            <span className="since-chip">What Our Clients Say</span>
            <h2 className="section-title mx-auto mt-3">Stories that reflect our commitment &amp; care</h2>
          </div>
        </section>

        <section className="section-sage">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <span className="since-chip">Franchise &amp; Partnership</span>
                <h2 className="section-title mt-3">Become a Part of KPK Pharmacy Network!</h2>
                <p>
                  From conceptualization to management, we handle it all. Our pharmacy is operational 24/7 and ensures support with just a snap of your prescription.
                </p>
                <h3 className="h4 mt-4">Key Benefits</h3>
                <ul className="kpk-benefits">
                  {partnershipBenefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
                </ul>
              </div>
              <div className="col-lg-6" id="partner">
                <KPKPartnerForm />
                <p className="text-center mt-3 mb-0">
                  Partnership enquiries: <a href="mailto:kpk@shplnagpur.com">kpk@shplnagpur.com</a>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact-kpk">
          <div className="container">
            <div className="text-center mb-5">
              <span className="since-chip">Pharmacy Locations</span>
              <h2 className="section-title mx-auto mt-3">Visit KPK Pharmacy</h2>
            </div>
            <div className="row g-4 justify-content-center">
              {locations.map((location) => (
                <div className="col-md-6" key={location.name}>
                  <article className="v-panel h-100">
                    <h3 className="h4">{location.name}</h3>
                    <p>{location.address}</p>
                    <a className="fw-semibold" href="tel:+918600174147">+91 8600174147</a>
                  </article>
                </div>
              ))}
            </div>
            <div className="text-center mt-4">
              <Link href="/contact-us/" className="btn btn-shpl">
                Contact us <ArrowRight size={16} className="ms-1" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer data={site} />
    </>
  );
}
