import Link from "next/link";
import {
  HeartHandshake,
  TrendingUp,
  UsersRound,
  Award,
  Scale,
  Lightbulb,
  FileText,
  Search,
  MessageCircle,
  BadgeCheck,
  MapPin,
  Phone,
  Mail
} from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CareerApplicationForm from "./CareerApplicationForm";
import site from "../content/siteContent";

const benefits = [
  { title: "Purpose-Driven Work", icon: HeartHandshake },
  { title: "Professional Growth", icon: TrendingUp },
  { title: "Supportive Work Environment", icon: UsersRound },
  { title: "Competitive Rewards", icon: Award },
  { title: "Work-Life Balance", icon: Scale },
  { title: "Innovation at the Core", icon: Lightbulb }
];

const steps = [
  { title: "Submit Your Application", text: "Fill out the application form and add your CV to your application email.", icon: FileText },
  { title: "Screening Process", text: "Our team reviews your application for the best fit.", icon: Search },
  { title: "Interview Round", text: "Attend interviews to showcase your skills.", icon: MessageCircle },
  { title: "Selection & Onboarding", text: "Get selected and start your journey with SHPL.", icon: BadgeCheck }
];

export default function CareersPage() {
  return (
    <>
      <Navbar data={site} />
      <main>
        <section className="page-banner">
          <div className="container position-relative">
            <span className="since-chip">Careers at SHPL</span>
            <h1>Why Join SHPL?</h1>
            <p className="fs-4 mt-3 mb-0">Shape Your Future with Purpose and Growth</p>
          </div>
        </section>

        <section className="migrated-content-section">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-9">
                <p className="fs-5">
                  At SHPL, we’re more than just a company—we’re a family that’s committed to making a difference in the healthcare industry. Working with us means being part of an innovative and purpose-driven team that values talent, nurtures growth, and fosters a positive work environment.
                </p>
                <p className="fs-5">
                  Join SHPL to advance your career, make an impact, and grow with a company that believes in empowering its employees to reach their full potential.
                </p>
                <Link className="btn btn-shpl mt-2" href="#application">Apply to SHPL</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section-sage">
          <div className="container">
            <h2 className="section-title mx-auto mb-5 text-center">Why Work With Us? — Features</h2>
            <div className="row g-4">
              {benefits.map(({ title, icon: Icon }) => (
                <div className="col-6 col-lg-4" key={title}>
                  <div className="glass-card h-100 text-center">
                    <Icon className="text-success mb-3" size={30} />
                    <h3 className="h5 mb-0">{title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="text-center mb-5">
              <span className="since-chip">How to Apply</span>
              <h2 className="section-title mx-auto mt-3">Simple Steps to Start Your Career at SHPL</h2>
              <p className="lead-narrow mx-auto">
                At SHPL, we make the hiring process smooth and efficient, ensuring that talented individuals can easily become part of our team.
              </p>
              <p className="lead-narrow mx-auto mb-0">Follow these four simple steps to apply and start your journey with us:</p>
            </div>
            <div className="row g-4">
              {steps.map(({ title, text, icon: Icon }, index) => (
                <div className="col-md-6 col-lg-3" key={title}>
                  <article className="v-panel h-100">
                    <span className="timeline-year">Step {index + 1}</span>
                    <Icon className="text-success my-3" size={28} />
                    <h3 className="h5">{title}</h3>
                    <p className="mb-0">{text}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-sage" id="application">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-9">
                <span className="since-chip">Start your journey</span>
                <h2 className="section-title mt-3 mb-4">Apply — Submit Your Application</h2>
                <CareerApplicationForm />
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="v-panel">
              <h2 className="section-title mb-4">Get In Touch</h2>
              <div className="row g-4">
                <div className="col-md-4">
                  <h3 className="h5"><MapPin className="text-success me-2" size={18} />Location</h3>
                  <p className="mb-0">Plot no. 495, Nandanvan Main Road, Nagpur, Maharashtra 440024</p>
                </div>
                <div className="col-md-4">
                  <h3 className="h5"><Phone className="text-success me-2" size={18} />Contact</h3>
                  <a href="tel:+919823384548">+91 9823384548</a>
                </div>
                <div className="col-md-4">
                  <h3 className="h5"><Mail className="text-success me-2" size={18} />Mail Us</h3>
                  <a href="mailto:feedback@shplnagpur.com">feedback@shplnagpur.com</a>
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
