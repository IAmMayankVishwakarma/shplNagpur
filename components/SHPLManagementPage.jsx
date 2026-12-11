import Image from "next/image";
import Link from "next/link";
import { ClipboardCheck, Stethoscope, Megaphone, ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ContactForm from "./ContactForm";
import site from "../content/siteContent";

const consultancySite = {
  ...site,
  brand: {
    ...site.brand,
    phone: "+91 9823384548",
    email: "consultancy@shplnagpur.com",
    hours: "Mon - Sat 10:30 am–7:30 pm"
  }
};

const services = [
  {
    title: "SHPL P.R.I.M.E — Hospital Management Audit",
    tagline: "Plan smart, execute better",
    text: "Our comprehensive management audit identifies gaps, evaluates performance, and delivers actionable insights to improve efficiency, profitability, and patient satisfaction.",
    icon: ClipboardCheck
  },
  {
    title: "Hospital Management Services (O&M)",
    tagline: "Grow your presence with us",
    text: "End-to-end operations and management to support smooth, safe, and efficient hospital functioning—while doctors focus on patients.",
    icon: Stethoscope
  },
  {
    title: "Hospital Field and Digital Marketing",
    tagline: "Clear voice, strong presence",
    text: "Data-driven marketing strategies to build your hospital’s brand, increase patient engagement, and drive measurable growth.",
    icon: Megaphone
  }
];

const challenges = [
  "A doctor managing patients and staff alone",
  "Staff struggling with chaotic shifts",
  "Billing, inventory, and departmental issues",
  "Patient drop-offs and a poor reputation"
];

const pillars = [
  { title: "Process Optimization", text: "Streamlining patient flow, admissions, and discharge protocols." },
  { title: "Staff Training & Allocation", text: "Clarifying roles, responsibilities, and shift systems for clinical and administrative teams." },
  { title: "Technology Integration", text: "Implementing hospital information systems for billing, records, and inventory." },
  { title: "Compliance & Accreditation", text: "Aligning hospital systems with NABH standards for quality and safety." },
  { title: "Patient-Centric Design", text: "Improving service touchpoints to support better care experiences." }
];

const outcomes = [
  { title: "Happier Patients", text: "Faster service, shorter wait times, and clearer communication support a better patient experience." },
  { title: "Stronger Teams", text: "Defined roles and fair shift systems can improve staff morale and help reduce burnout." },
  { title: "Leaner Operations", text: "Better planning helps deploy resources, inventory, and manpower efficiently." },
  { title: "A Growing Reputation", text: "Organized, reliable, patient-focused services help build trust and encourage referrals." }
];

const faqs = [
  {
    question: "What is hospital management consultancy, and how can it benefit my healthcare facility?",
    answer: "Hospital management consultancy offers expert guidance in managing healthcare operations, optimizing resources, enhancing patient experiences, and improving efficiency. SHPL provides customized solutions to help hospitals streamline services, manage costs, and improve delivery."
  },
  {
    question: "Can SHPL help with hospital quality accreditation?",
    answer: "Yes. We guide healthcare facilities through accreditation preparation, including audits, documentation support, and training for NABH and other quality standards."
  },
  {
    question: "How does SHPL improve hospital staff management?",
    answer: "We offer support across HR and staff management, from recruitment and training to performance evaluation and retention strategies, with the goal of building skilled and effective healthcare teams."
  },
  {
    question: "What is the process for engaging SHPL’s consultancy services?",
    answer: "We begin with a consultation to understand your needs and challenges, then assess your facility, develop a tailored strategy, and work collaboratively with you on implementation."
  },
  {
    question: "What is NABH accreditation?",
    answer: "NABH accreditation is a quality certification for hospitals in India, awarded by the National Accreditation Board for Hospitals & Healthcare Providers, a board of the Quality Council of India, to facilities that meet its standards for patient safety and care."
  },
  {
    question: "How long is NABH accreditation valid?",
    answer: "NABH accreditation is valid for three years, with surveillance assessments during that period to confirm continued compliance. Facilities then apply for re-accreditation."
  },
  {
    question: "How long does it take to get NABH accreditation?",
    answer: "The timeline varies by facility. Many hospitals take around 8–15 months, depending on their current quality systems, size, and the time needed to address gaps."
  },
  {
    question: "What is the current edition of NABH standards?",
    answer: "The 6th edition of the NABH Accreditation Standards for Hospitals has been in effect since 1 January 2025, with 639 objective elements across ten chapters and added emphasis on digital health and patient-centred care. Entry Level certification standards moved to a 2nd edition in January 2026."
  },
  {
    question: "Is NABH accreditation mandatory?",
    answer: "NABH accreditation is voluntary, but it is increasingly required or preferred for insurance and TPA empanelment, government scheme participation, and to compete credibly for patients."
  },
  {
    question: "Can a small hospital or nursing home get NABH certified?",
    answer: "Yes. NABH offers a tiered pathway, including Entry Level certification, so smaller facilities and first-time applicants can begin their quality journey and progress over time."
  }
];

const clientLogos = [
  { src: "Client-Logo-1.jpg", name: "Healthcare client logo 1" },
  { src: "Client-Logo-2.webp", name: "Healthcare client logo 2" },
  { src: "Client-Logo-3.webp", name: "Healthcare client logo 3" },
  { src: "Client-Logo-8.webp", name: "Healthcare client logo 4" },
  { src: "Client-Logo-12.webp", name: "Healthcare client logo 5" },
  { src: "Client-Logo-13.webp", name: "Healthcare client logo 6" }
];

const imagePath = (filename) => `/uploads/2025/07/${filename}`;

export default function SHPLManagementPage() {
  return (
    <>
      <Navbar data={consultancySite} />
      <main>
        <section className="consultancy-hero">
          <div className="container">
            <div className="consultancy-hero-copy">
              <span className="since-chip">SHPL Management Consultancy</span>
              <h1>Hospital Management Consultancy in India</h1>
              <p>You focus on patients.<br />We’ll run the hospital.</p>
              <Link className="btn btn-shpl mt-3" href="#services">Discover Our Services</Link>
            </div>
          </div>
        </section>

        <section id="services" className="section-sage">
          <div className="container">
            <div className="text-center mb-5">
              <span className="since-chip">Our Services</span>
              <h2 className="section-title mx-auto mt-3">Plan Smart, Execute Better</h2>
            </div>
            <div className="row g-4">
              {services.map(({ title, tagline, text, icon: Icon }) => (
                <div className="col-lg-4" key={title}>
                  <article className="glass-card h-100">
                    <Icon className="text-success mb-3" size={34} />
                    <p className="text-success text-uppercase fw-semibold small mb-2">{tagline}</p>
                    <h3 className="h4">{title}</h3>
                    <p>{text}</p>
                    <Link href="#contact-consultancy" className="btn btn-shpl mt-2">
                      {title.startsWith("SHPL P.R.I.M.E") ? "Explore Services" : title.startsWith("Hospital Management Services") ? "View Services" : "View Solutions"}
                    </Link>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-forest">
          <div className="container">
            <h2 className="section-title mx-auto mb-5 text-center">Our Achievements</h2>
            <div className="row g-4 text-center">
              {["Team Strength", "Happy Clients", "Helped Hospital Grow", "Healthcare Facilities Planned"].map((label) => (
                <div className="col-6 col-lg-3" key={label}>
                  <div className="stat-num">0+</div>
                  <p className="mt-2 mb-0">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <span className="since-chip">Who we are</span>
                <h2 className="section-title mt-3">Built By Healthcare Professionals.</h2>
                <p className="fs-5">At SHPL Management Consultancy, we help hospitals run better, grow faster, and work smarter.</p>
              </div>
              <div className="col-lg-6">
                <Image
                  src={imagePath("SHPL-management-consultancy-img.webp")}
                  alt="Healthcare professionals working together on hospital management"
                  width={1024}
                  height={515}
                  className="img-fluid rounded-4"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section-sage">
          <div className="container">
            <div className="text-center mb-5">
              <span className="since-chip">The SHPL Experience</span>
              <h2 className="section-title mx-auto mt-3">A Journey Maybe Similar Like Yours</h2>
            </div>
            <div className="row align-items-center g-5 mb-5">
              <div className="col-lg-5">
                <Image
                  src={imagePath("shpl-journey-2.webp")}
                  alt="SHPL journey supporting the growth of a hospital"
                  width={1536}
                  height={613}
                  className="img-fluid rounded-4"
                />
              </div>
              <div className="col-lg-7">
                <h3 className="h3">The Beginning: A Hospital Trembling in Crisis</h3>
                <p>
                  A 35-bedded hospital was running almost entirely on one doctor’s shoulders. From treating patients to chasing payments, managing staff, and handling daily operational firefighting, everything flowed through him. There were no defined processes or accountability structures. Every decision needed the doctor’s attention. The hospital wasn’t being managed; it was being survived, one exhausting day at a time.
                </p>
                <h4 className="h5 mt-4">Challenges</h4>
                <ol className="mb-0">
                  {challenges.map((challenge) => <li key={challenge}>{challenge}</li>)}
                </ol>
              </div>
            </div>
            <div className="row g-4 mb-5">
              <div className="col-12">
                <span className="since-chip">The Turning Point</span>
                <h3 className="h2 mt-3">One Call That Turned Chaos into Order</h3>
                <p className="lead-narrow">
                  The doctor knew something had to change—not another quick fix, but a complete operational overhaul. SHPL Management Consultancy began with an audit of clinical, administrative, and financial functions, then designed a customized transformation roadmap built on five pillars.
                </p>
              </div>
              {pillars.map((pillar, index) => (
                <div className="col-md-6 col-lg-4" key={pillar.title}>
                  <article className="v-panel h-100">
                    <span className="timeline-year">0{index + 1}</span>
                    <h4 className="h5 mt-3">{pillar.title}</h4>
                    <p className="mb-0">{pillar.text}</p>
                  </article>
                </div>
              ))}
            </div>
            <div className="v-panel">
              <span className="since-chip">The Outcome</span>
              <h3 className="h2 mt-3">A Hospital Resurrected &amp; Rising</h3>
              <p>Within months, the change was evident:</p>
              <div className="row g-4">
                {outcomes.map((outcome) => (
                  <div className="col-md-6" key={outcome.title}>
                    <h4 className="h5">{outcome.title}</h4>
                    <p className="mb-0">{outcome.text}</p>
                  </div>
                ))}
              </div>
              <p className="fs-5 mt-4 mb-0">And the doctor? He’s back where he belongs—with his patients, not buried in paperwork.</p>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-7">
                <span className="since-chip">Hospital Management Expertise</span>
                <h2 className="section-title mt-3">How Do Professional Hospital Consultants Add Real Value?</h2>
                <p>
                  Professional hospital consultants add value by turning operational challenges into structured, sustainable systems. Medical excellence alone does not make a hospital successful—thriving hospitals also need a management framework for quality care, operational efficiency, and financial sustainability.
                </p>
                <p className="mb-0">
                  SHPL Management Consultancy brings hands-on expertise in hospital planning, NABH-aligned processes, staff systems, and cost optimization, helping doctors focus on medicine while hospital operations are managed effectively.
                </p>
              </div>
              <div className="col-lg-5">
                <Image
                  src={imagePath("audit-image.webp")}
                  alt="Hospital audit and management planning"
                  width={600}
                  height={900}
                  className="img-fluid rounded-4"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section-sage">
          <div className="container">
            <div className="text-center mb-5">
              <span className="since-chip">Our Products</span>
              <h2 className="section-title mx-auto mt-3">Enhancing Transparency, Performance and Patient Trust</h2>
              <p className="lead-narrow mx-auto">At SHPL, we provide smart audit solutions that help hospitals boost transparency, efficiency, and patient care.</p>
            </div>
            <div className="row g-4">
              <div className="col-lg-6">
                <article className="glass-card h-100">
                  <Image src={imagePath("audit.webp")} alt="Hospital audit report and performance review" width={600} height={900} className="consultancy-product-image mb-4" />
                  <span className="since-chip">Hospital Audit</span>
                  <h3 className="h3 mt-3">P.R.I.M.E</h3>
                  <p className="fw-semibold">Performance Review &amp; Inspection for Medical Establishments</p>
                  <p className="mb-0">
                    P.R.I.M.E provides a comprehensive evaluation of a healthcare facility’s operational, clinical, and administrative functions. We identify compliance gaps, workflow inefficiencies, financial leakages, and quality-improvement opportunities. Our team reviews patient-care protocols, documentation, inventory, HR systems, and readiness for NABH or other accreditation standards, then provides actionable, tailored recommendations.
                  </p>
                </article>
              </div>
              <div className="col-lg-6">
                <article className="glass-card h-100">
                  <Image src={imagePath("shpl-web-ui-new.webp")} alt="SHPL digital experience and virtual tour interface" width={768} height={1111} className="consultancy-product-image mb-4" />
                  <span className="since-chip">Virtual Tour</span>
                  <h3 className="h3 mt-3">360 Insights</h3>
                  <p>SHPL’s virtual tour solution offers an immersive 360-degree walkthrough so patients and stakeholders can experience a facility remotely.</p>
                  <h4 className="h5">Key Features</h4>
                  <ul className="mb-0">
                    <li>High-resolution, interactive 360° walkthroughs</li>
                    <li>Department-wise tagging and virtual navigation</li>
                    <li>Integration with your website or marketing platforms</li>
                    <li>Showcase infrastructure, hygiene, and technology standards</li>
                  </ul>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="consultancy-cta">
          <div className="container text-center">
            <span className="since-chip">Let’s Work Together</span>
            <h2 className="section-title mx-auto mt-3">Looking for Exceptional &amp; Tailored Hospital Consultation?</h2>
            <p className="lead-narrow mx-auto">Discover how SHPL Management Consultancy can create lasting impact for your organization.</p>
            <Link className="btn btn-shpl mt-2" href="#contact-consultancy">Contact Us Today</Link>
          </div>
        </section>

        <section>
          <div className="container text-center">
            <span className="since-chip">What Our Clients Say</span>
            <h2 className="section-title mx-auto mt-3">Customers Experience</h2>
            <p className="lead-narrow mx-auto mb-0">We value the trust of every healthcare organization we work with.</p>
          </div>
        </section>

        <section className="section-sage">
          <div className="container">
            <div className="text-center mb-5">
              <span className="since-chip">FAQs</span>
              <h2 className="section-title mx-auto mt-3">Quick Answers to Common Questions</h2>
              <p className="lead-narrow mx-auto mb-0">
                Get answers about our services and how SHPL Management Consultancy can help transform healthcare facilities and business operations.
              </p>
            </div>
            <div className="faq-list">
              {faqs.map(({ question, answer }, index) => (
                <details className="faq-item" key={question}>
                  <summary><span className="faq-number">Q{index + 1}.</span> {question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact-consultancy">
          <div className="container">
            <div className="text-center mb-5">
              <span className="since-chip">Contact Us</span>
              <h2 className="section-title mx-auto mt-3">Get in Touch</h2>
              <p className="lead-narrow mx-auto">Visit us or simply send us an email anytime. If you have any questions, please feel free to contact us.</p>
            </div>
            <div className="row g-5">
              <div className="col-lg-5">
                <h3 className="h4">Reach Our Team</h3>
                <p><Phone size={17} className="me-2 text-success" /><a href="tel:+919823384548">+91 98233 84548</a></p>
                <p><Mail size={17} className="me-2 text-success" /><a href="mailto:consultancy@shplnagpur.com">consultancy@shplnagpur.com</a></p>
                <p><MapPin size={17} className="me-2 text-success" />Plot no. 495, Nandanvan Main Rd, Neharu Nagar, Azamshah Layout, Nagpur, Maharashtra 440024.</p>
                <p><strong>Hours:</strong> Mon - Sat 10:30 am–7:30 pm</p>
              </div>
              <div className="col-lg-7">
                <ContactForm
                  title="Send Us a Message"
                  hideSubject
                  fixedSubject="SHPL Management Consultancy Inquiry"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section-sage">
          <div className="container">
            <div className="text-center mb-5">
              <span className="since-chip">Our Esteemed Clients</span>
              <h2 className="section-title mx-auto mt-3">Trusted by Leading Healthcare Institutions</h2>
              <p className="lead-narrow mx-auto mb-0">
                SHPL Management Consultancy is honored to collaborate with healthcare facilities, providing tailored management solutions that enhance operational efficiency and patient care.
              </p>
            </div>
            <div className="row g-4 justify-content-center">
              {clientLogos.map((logo) => (
                <div className="col-6 col-md-4 col-lg-2" key={logo.src}>
                  <div className="consultancy-client-logo">
                    <Image
                      src={imagePath(logo.src)}
                      alt={logo.name}
                      width={300}
                      height={300}
                      className="img-fluid"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-4">
              <Link href="/contact-us/" className="btn btn-shpl">
                Discuss your facility’s needs <ArrowRight size={16} className="ms-1" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer data={site} />
    </>
  );
}
