import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, MapPin, Mail, Phone } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import AppointmentForm from "./AppointmentForm";
import site from "../content/siteContent";

const hospitalSite = {
  ...site,
  brand: {
    ...site.brand,
    phone: "+91 9011034595",
    email: "shki@shplnagpur.com",
    hours: "Open 24 hours"
  }
};

const specialties = [
  {
    title: "Hemodialysis Packages",
    text: "Our Kinniayusham dialysis packages offer affordable dialysis, helping patients complete their treatment without undue financial burden.",
    image: "kidney-dialysis-1.webp"
  },
  {
    title: "Kidney Transplant Expertise",
    text: "Our kidney transplant services combine specialist expertise and advanced facilities to support safe, carefully coordinated procedures.",
    image: "kidney-transplantation.webp"
  },
  {
    title: "Super Specialist Surgeons",
    text: "Our experienced transplant surgeons bring specialist knowledge, precision, and compassionate care to every procedure.",
    image: "surgery.webp"
  },
  {
    title: "Keyhole Surgery for Kidney Stones",
    text: "Advanced keyhole surgery options for kidney stone removal are designed to minimize discomfort and support recovery.",
    image: "kidney-1.webp"
  },
  {
    title: "Peritoneal Dialysis",
    text: "A dialysis alternative using the peritoneum for waste removal, with care tailored to comfort, safety, and lifestyle needs.",
    image: "dialysis.webp"
  },
  {
    title: "Proteinuria Management",
    text: "Targeted care for excess protein in urine, focused on preserving kidney function and reducing the risk of complications.",
    image: "protein-1.webp"
  },
  {
    title: "UTI Treatment and Infection Care",
    text: "Treatment and prevention support for recurrent urinary tract infections, with a focus on kidney health and patient comfort.",
    image: "nephrology-1.webp"
  },
  {
    title: "Kidney Biopsy",
    text: "Kidney tissue sampling to help diagnose conditions and guide personalized treatment planning.",
    image: "kidney-biopsy-1.webp"
  },
  {
    title: "Kidney Cysts",
    text: "Assessment and management of kidney cysts to address symptoms, reduce potential complications, and support kidney health.",
    image: "kidney-cyst-1.webp"
  },
  {
    title: "Treatment for Elevated Creatinine",
    text: "Personalized evaluation and treatment planning for elevated creatinine and kidney function concerns.",
    image: "kidney-disease-1.webp"
  },
  {
    title: "Autoimmune Kidney Disease Treatment",
    text: "Tailored care for autoimmune kidney disorders, with a focus on protecting kidney health.",
    image: "kidney-1.webp"
  },
  {
    title: "Diabetes and Kidney Disease",
    text: "Care to help manage diabetes and its effects on kidney function, in coordination with your medical team.",
    image: "diabetes-1.webp"
  },
  {
    title: "AV Fistula Surgery",
    text: "AV fistula surgery creates vascular access for dialysis and is commonly used for people with chronic kidney disease.",
    image: "veins-1.webp"
  },
  {
    title: "Permanent and Temporary Catheter Insertion for Dialysis",
    text: "Dialysis catheter insertion options for patients who require temporary or longer-term access for treatment.",
    image: "catheter-1.webp"
  }
];

const facilities = [
  { title: "24/7 Emergency Services", image: "emergency-1.webp" },
  { title: "Advanced ICU and Critical Care Units", image: "emergency.webp" },
  { title: "Ambulance Services", image: "ambulance.webp" },
  { title: "VIP Rooms and Private Wards", image: "hospital-bed.webp" },
  { title: "State-of-the-Art Diagnostic Services", image: "medical.webp" },
  { title: "Pharmacy and Lab Services", image: "pharmacy-2.webp" }
];

const gallery = [
  { image: "SHKI-Gallery-img-1.jpg", alt: "Healthcare professionals and youth participating in the SHKI kidney health walkathon", title: "Kidney Health Walkathon" },
  { image: "SHKI-Gallery-img-3.jpg", alt: "Community group promoting the SHKI kidney health awareness campaign", title: "Kidney Health Awareness Campaign" },
  { image: "SHKI-Gallery-img-2.jpg", alt: "Healthcare leaders receiving an award for healthcare excellence", title: "Healthcare Excellence Award" }
];

const questions = [
  {
    question: "What makes Shravan Multispeciality Hospital & Kidney Institute (SHKI) a leading kidney care center?",
    answer: "SHKI is a kidney hospital in Nagpur specializing in nephrology, urology, and advanced kidney treatments. With specialist teams and dedicated facilities, we support diagnosis and treatment for a range of kidney conditions."
  },
  {
    question: "What specialized treatments and services does SHKI offer?",
    answer: "We provide kidney care services including dialysis, kidney transplant expertise, keyhole surgery for kidney stones, and management of chronic kidney disease."
  },
  {
    question: "How many beds are available at SHKI?",
    answer: "SHKI offers a well-equipped facility with over 30 beds, providing care for patients across various specialties."
  },
  {
    question: "How can I book an appointment or seek consultation at SHKI?",
    answer: "Call our helpline at +91 9011034595 or visit us at Plot No. 495, Nandanvan Main Road, Nagpur, Maharashtra 440024. Our team can provide guidance and appointment information."
  }
];

const imagePath = (filename) => `/uploads/2025/07/${filename}`;

export default function ShravanHospitalPage() {
  return (
    <>
      <Navbar data={hospitalSite} />
      <main>
        <section className="shki-hero">
          <div className="container">
            <div className="shki-hero-copy">
              <span className="since-chip">Open 24 hours</span>
              <h1>Welcome to SHKI Multispecialty Hospital</h1>
              <h2>Specialized Kidney Care Center in Nagpur</h2>
              <p>
                At Shravan Multispeciality Hospital &amp; Kidney Institute (SHKI), we redefine excellence in kidney care with advanced diagnostics, renowned nephrology experts, and tailor-made treatment measures ensuring world-class healthcare with a personal touch.
              </p>
              <a className="btn btn-shpl" href="#specialties">Our Specialties</a>
            </div>
          </div>
        </section>

        <section className="section-sage" id="appointment">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-5">
                <span className="since-chip">Appointments</span>
                <h2 className="section-title mt-3">We’re here to help you</h2>
                <p className="fs-4">Book Appointment</p>
                <p className="lead-narrow">Share your details and our team will be in touch to help with your appointment request.</p>
                <a href="tel:+919011034595" className="fw-semibold"><Phone size={17} className="me-2" />+91 9011034595</a>
              </div>
              <div className="col-lg-7">
                <AppointmentForm />
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <Image
                  src={imagePath("SHKI-about-section-image.webp")}
                  alt="Doctors holding a green globe, symbolizing holistic and compassionate kidney care at SHKI"
                  width={727}
                  height={667}
                  className="img-fluid rounded-4"
                />
              </div>
              <div className="col-lg-6">
                <span className="since-chip">Nagpur’s Premier Kidney Care Center</span>
                <h2 className="section-title mt-3">About SHKI</h2>
                <h3 className="h4 mb-3">Advanced Healthcare with Compassion &amp; Precision</h3>
                <p>
                  At Shravan Multispeciality Hospital &amp; Kidney Institute, your health and well-being are at the heart of everything we do. As Nagpur’s premier kidney care destination, we combine medical expertise with compassion to deliver nephrology and urology services.
                </p>
                <p>
                  Our commitment goes beyond treatment: we believe in holistic healing. Our dedicated palliative care services enhance quality of life, offering comfort, dignity, and support. At SHKI, we stand by you at every step, guiding you toward a healthier future with comprehensive, patient-centered care managed by SHPL.
                </p>
                <Link className="btn btn-shpl mt-2" href="/contact-us/">Contact us</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section-sage" id="specialties">
          <div className="container">
            <div className="text-center mb-5">
              <span className="since-chip">Proudly Embraces</span>
              <h2 className="section-title mx-auto mt-3">Kidney Care Specialties</h2>
              <p className="lead-narrow mx-auto mb-0">Central Nagpur’s Most Trusted Kidney Care Facility</p>
            </div>
            <div className="row g-4">
              {specialties.map((specialty) => (
                <div className="col-md-6 col-lg-4" key={specialty.title}>
                  <article className="glass-card h-100">
                    <Image
                      src={imagePath(specialty.image)}
                      alt=""
                      width={96}
                      height={96}
                      className="shki-specialty-image mb-3"
                    />
                    <h3 className="h5">{specialty.title}</h3>
                    <p className="mb-0">{specialty.text}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="shki-care-cta">
          <div className="container">
            <div className="row align-items-center g-4">
              <div className="col-lg-8">
                <span className="since-chip">Super Specialty Healthcare</span>
                <h2 className="section-title mt-3">Need Expert Medical Care? We’re Here for You!</h2>
                <p className="lead-narrow mb-0">
                  Have questions or need specialized medical assistance? SHKI is committed to providing super-specialty kidney care with expert doctors and advanced treatments. Contact us for patient-focused healthcare services.
                </p>
              </div>
              <div className="col-lg-4 text-lg-end">
                <a className="d-block fs-5 fw-semibold mb-3" href="tel:+919011034595">Get in Touch: +91 9011034595</a>
                <Link className="btn btn-shpl" href="/contact-us/">Contact us</Link>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="text-center mb-5">
              <span className="since-chip">Patient Care</span>
              <h2 className="section-title mx-auto mt-3">Comprehensive Healthcare Facilities</h2>
              <p className="lead-narrow mx-auto mb-0">World-Class Services for Your Comfort and Well-being</p>
            </div>
            <div className="row g-4">
              {facilities.map((facility) => (
                <div className="col-6 col-lg-4" key={facility.title}>
                  <article className="v-panel h-100 d-flex align-items-center gap-3">
                    <Image src={imagePath(facility.image)} alt="" width={56} height={56} className="shki-facility-image" />
                    <h3 className="h5 mb-0">{facility.title}</h3>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-forest">
          <div className="container">
            <div className="text-center mb-5">
              <span className="since-chip">Milestones of Success</span>
              <h2 className="section-title mx-auto mt-3">SHKI’s Healthcare Excellence Journey</h2>
            </div>
            <div className="row g-4 text-center">
              {["Smiling Recoveries", "Emergency Cases Treated", "Successful Dialysis", "Medical Experts"].map((label) => (
                <div className="col-6 col-lg-3" key={label}>
                  <div className="stat-num">0+</div>
                  <p className="mt-2 mb-0">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-sage">
          <div className="container">
            <div className="text-center mb-5">
              <span className="since-chip">Our Community</span>
              <h2 className="section-title mx-auto mt-3">SHKI in the Community</h2>
            </div>
            <div className="row g-4">
              {gallery.map((item) => (
                <div className="col-md-4" key={item.image}>
                  <figure className="glass-card h-100 mb-0">
                    <Image
                      src={imagePath(item.image)}
                      alt={item.alt}
                      width={768}
                      height={560}
                      className="img-fluid rounded-3 w-100 shki-gallery-image"
                    />
                    <figcaption className="h5 mt-3 mb-0">{item.title}</figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="text-center">
              <span className="since-chip">Heartwarming Testaments</span>
              <h2 className="section-title mx-auto mt-3">Words of our Patients</h2>
              <p className="lead-narrow mx-auto mb-0">Every patient’s experience matters. Contact our team to learn more about patient care at SHKI.</p>
            </div>
          </div>
        </section>

        <section className="section-sage">
          <div className="container">
            <div className="text-center mb-5">
              <span className="since-chip">FAQs</span>
              <h2 className="section-title mx-auto mt-3">Answers to Your Questions</h2>
              <p className="lead-narrow mx-auto mb-0">Find answers to common questions about SHKI’s services, facilities, and patient care.</p>
            </div>
            <div className="faq-list">
              {questions.map(({ question, answer }, index) => (
                <details className="faq-item" key={question}>
                  <summary><span className="faq-number">Q{index + 1}.</span> {question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact-shki">
          <div className="container">
            <div className="row g-5">
              <div className="col-lg-5">
                <span className="since-chip">Contact us</span>
                <h2 className="section-title mt-3">Reach Our Team</h2>
                <p><Phone size={17} className="me-2 text-success" /><a href="tel:+919011034595">+91 9011034595</a></p>
                <p><Mail size={17} className="me-2 text-success" /><a href="mailto:shki@shplnagpur.com">shki@shplnagpur.com</a></p>
                <p><MapPin size={17} className="me-2 text-success" />Plot No. 239, Near Shikshak Sahakari Bank, Nandanvan, Nagpur, Maharashtra 440024.</p>
                <p className="small">Visiting address: Plot No. 239, Nandanvan Main Road, near Shikshak Sahakari Bank, New Nandanvan Layout, Nandanvan, Nagpur, Maharashtra 440024.</p>
                <p><Clock3 size={17} className="me-2 text-success" />Open 24 hours</p>
                <Link className="btn btn-shpl mt-2" href="/contact-us/">Contact SHPL</Link>
              </div>
              <div className="col-lg-7">
                <div className="v-panel h-100">
                  <h3 className="h3 mb-3">Need help booking?</h3>
                  <p className="lead-narrow">Call our team for appointment guidance or send an appointment request using the form above.</p>
                  <a className="btn btn-shpl" href="#appointment">Book Appointment <ArrowRight size={16} className="ms-1" /></a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer data={site} />
    </>
  );
}
