import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  Baby,
  BedDouble,
  HeartPulse,
  Hospital,
  Stethoscope
} from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ContactForm from "./ContactForm";
import site from "../content/siteContent";

const pnhSite = {
  ...site,
  brand: {
    ...site.brand,
    phone: "+91 86001 10422",
    email: "pnh@shplnagpur.com",
    hours: "Monday – Saturday, 10 AM – 4 PM"
  }
};

const reasons = [
  {
    title: "Comprehensive Mom & Child Support",
    text: "Specialized care programs for maternal health and newborn well-being."
  },
  {
    title: "Fertility & Preconception Counseling",
    text: "Expert support for couples planning to start a family, including assessments and lifestyle guidance."
  },
  {
    title: "High-Risk Pregnancy Management",
    text: "Advanced monitoring and care plans for complex pregnancies, supporting the safety of both mother and baby."
  },
  {
    title: "Postnatal Recovery Care",
    text: "Tailored programs to help new mothers heal, regain strength, and adjust comfortably to motherhood."
  }
];

const services = [
  { title: "Obstetrics & Gynaecology", text: "Expert care for women's health, pregnancy, and childbirth.", image: "PNH-service-1.webp" },
  { title: "Pediatrics", text: "Comprehensive care for infants, children, and adolescents.", image: "PNH-service-2.webp" },
  { title: "Neonatology", text: "Newborn care focused on health and early development.", image: "PNH-service-3.webp" },
  { title: "Fetal Medicine", text: "Specialized care for unborn babies and pregnancy complications.", image: "PNH-service-4.webp" },
  { title: "Ultrasound", text: "Crystal-clear, non-invasive imaging for pregnancy and women's health.", image: "PNH-service-5.webp" },
  { title: "Endoscopy", text: "Gentle, accurate diagnostics with minimal discomfort and faster recovery.", image: "PNH-service-6.webp" },
  { title: "USG (Ultrasonography)", text: "High-resolution scans for timely, real-time insights into internal health.", image: "PNH-service-7.webp" },
  { title: "Reproductive Medicine", text: "Comprehensive fertility care with heart, science, and hope.", image: "PNH-service-8.webp" },
  { title: "Nutrition & Diet", text: "Personalized nutrition plans that nurture healing, growth, and wellness.", image: "PNH-service-9.webp" }
];

const facilities = [
  { title: "Labor & Delivery Rooms", icon: Hospital },
  { title: "Neonatal Intensive Care Unit", icon: Baby },
  { title: "Pediatric Intensive Care Unit", icon: HeartPulse },
  { title: "Emergency & Critical Care", icon: Activity },
  { title: "Modern Operation Theatres", icon: Stethoscope },
  { title: "Comfortable Patient Rooms", icon: BedDouble }
];

const gallery = [
  { image: "PNH-Galler-image-1.webp", alt: "Spacious hospital reception and waiting area at Pugalia Nursing Home", title: "Reception & Waiting Area" },
  { image: "PNH-Galler-image-2.webp", alt: "Clean hallway and nurse desk at Pugalia Nursing Home", title: "Hospital Hallway" },
  { image: "PNH-Galler-image-3.webp", alt: "Modern medical consultation room with desk and seating", title: "Consultation Space" },
  { image: "PNH-Galler-image-4.webp", alt: "Labor and delivery room with hospital bed and monitors", title: "Labor & Delivery Room" },
  { image: "PNH-Galler-image-5.webp", alt: "Comfortable private patient room with bed and bedside amenities", title: "Patient Room" }
];

const imagePath = (filename) => `/uploads/2025/07/${filename}`;

export default function PugaliaNursingHomePage() {
  return (
    <>
      <Navbar data={pnhSite} />
      <main>
        <section className="pnh-hero">
          <div className="container">
            <div className="pnh-hero-copy">
              <span className="since-chip">Mother &amp; Child Care</span>
              <h1>Welcome to Pugalia Nursing Home</h1>
              <h2>Mother and child care hospital in Nagpur</h2>
              <p>
                From your first period to the early years of your little one, we walk beside you on this beautiful journey, providing unwavering support, essential resources, and compassionate care every step of the way.
              </p>
              <Link className="btn btn-shpl" href="#services">Explore Our Services</Link>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <Image
                  src={imagePath("PNH-About-section-image.webp")}
                  alt="Mother and child care at Pugalia Nursing Home"
                  width={768}
                  height={704}
                  className="img-fluid rounded-4"
                />
              </div>
              <div className="col-lg-6">
                <span className="since-chip">About Pugalia Nursing Home</span>
                <h2 className="section-title mt-3">Embracing Healthcare for Mother &amp; Child</h2>
                <p>
                  Established in 2021, Pugalia Nursing Home (PNH) is dedicated to providing high-quality, patient-centric healthcare, with a special focus on maternity and neonatal care. From pregnancy to your baby’s earliest days, we offer compassionate treatment backed by advanced medical procedures to support the well-being of both mother and child.
                </p>
                <p>
                  Our comprehensive services span various specialties, delivering holistic care for individuals and families at every stage of life.
                </p>
                <ul className="pnh-feature-list">
                  <li><strong>Dedicated Mother &amp; Child Care:</strong> Focused care for maternity, neonatal, and pediatric health.</li>
                  <li><strong>Advanced Medical Facilities:</strong> Modern technology to support precise diagnosis and effective treatment.</li>
                </ul>
                <Link className="btn btn-shpl mt-2" href="/contact-us/">Contact Us</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section-sage">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-5">
                <span className="since-chip">Why Choose PNH?</span>
                <h2 className="section-title mt-3">Care and comfort for every step of your journey</h2>
                <Image
                  src={imagePath("PNH-why-choose-us-image.webp")}
                  alt="Compassionate mother and child healthcare at Pugalia Nursing Home"
                  width={768}
                  height={505}
                  className="img-fluid rounded-4 mt-4"
                />
              </div>
              <div className="col-lg-7">
                <div className="row g-3">
                  {reasons.map((reason, index) => (
                    <div className="col-md-6" key={reason.title}>
                      <article className="glass-card h-100">
                        <span className="timeline-year">0{index + 1}</span>
                        <h3 className="h5 mt-3">{reason.title}</h3>
                        <p className="mb-0">{reason.text}</p>
                      </article>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="container">
            <div className="text-center mb-5">
              <span className="since-chip">Our Services</span>
              <h2 className="section-title mx-auto mt-3">Healing with Innovation and Heart</h2>
            </div>
            <div className="row g-4">
              {services.map((service) => (
                <div className="col-md-6 col-lg-4" key={service.title}>
                  <article className="glass-card h-100">
                    <Image
                      src={imagePath(service.image)}
                      alt=""
                      width={300}
                      height={198}
                      className="pnh-service-image mb-3"
                    />
                    <h3 className="h5">{service.title}</h3>
                    <p className="mb-0">{service.text}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pnh-motherhood-cta">
          <div className="container text-center">
            <span className="since-chip">Your Health, Our Priority</span>
            <h2 className="section-title mx-auto mt-3">Embrace the Journey of Motherhood</h2>
            <p className="lead-narrow mx-auto">
              Start the beautiful journey of becoming a mother in the care and comfort of our Mother &amp; Child Wing.
            </p>
            <Link className="btn btn-shpl mt-2" href="/contact-us/">Contact us</Link>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="text-center mb-5">
              <span className="since-chip">Comprehensive Care Facilities</span>
              <h2 className="section-title mx-auto mt-3">Expert Care at Its Best, Putting Your Worries to Rest</h2>
            </div>
            <div className="row g-4">
              {facilities.map(({ title, icon: Icon }) => (
                <div className="col-6 col-lg-4" key={title}>
                  <article className="v-panel h-100 d-flex align-items-center gap-3">
                    <Icon className="text-success flex-shrink-0" size={32} />
                    <h3 className="h5 mb-0">{title}</h3>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-sage">
          <div className="container">
            <div className="text-center mb-5">
              <span className="since-chip">Inside Pugalia</span>
              <h2 className="section-title mx-auto mt-3">A Visual Tour</h2>
            </div>
            <div className="row g-4">
              {gallery.map((item) => (
                <div className="col-md-6 col-lg-4" key={item.image}>
                  <figure className="glass-card h-100 mb-0">
                    <Image
                      src={imagePath(item.image)}
                      alt={item.alt}
                      width={300}
                      height={300}
                      className="img-fluid rounded-3 w-100 pnh-gallery-image"
                    />
                    <figcaption className="h5 mt-3 mb-0">{item.title}</figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="container text-center">
            <span className="since-chip">Patient Testimonials</span>
            <h2 className="section-title mx-auto mt-3">Voices of Gratitude</h2>
            <p className="lead-narrow mx-auto mb-0">We are grateful to every family who places their trust in Pugalia Nursing Home.</p>
          </div>
        </section>

        <section className="section-sage" id="contact-pnh">
          <div className="container">
            <div className="row align-items-start g-5">
              <div className="col-lg-5">
                <span className="since-chip">Get in Touch with PNH</span>
                <h2 className="section-title mt-3">We’d Love To Help You</h2>
                <p><strong>Phone:</strong> <a href="tel:+918600110422">+91 86001 10422</a></p>
                <p><strong>Email:</strong> <a href="mailto:pnh@shplnagpur.com">pnh@shplnagpur.com</a></p>
                <p><strong>Address:</strong><br />Shivam Towers, Bhandara Road, Satnami Nagar, Wardhaman Nagar Colony, Nagpur, Maharashtra 440008.</p>
              </div>
              <div className="col-lg-7">
                <ContactForm title="Contact Pugalia Nursing Home" optionalMessage />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer data={site} />
    </>
  );
}
