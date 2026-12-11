import Link from "next/link";
import { Phone } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import site from "../content/siteContent";

const questions = [
  {
    question: "What is SHPL Care Network?",
    answer: "SHPL Care Network is a diversified conglomerate encompassing various sectors, including healthcare, management consultancy, pharmacy, and food services. Notably, it operates Shravan Multispeciality Hospital & Kidney Institute, providing specialized medical care, and Neevaran Laundry Easy, offering convenient laundry solutions."
  },
  {
    question: "How can I join or apply to SHPL Care Network?",
    answer: "To join SHPL Care Network, click on the Contact Us tab and fill out the application form available there."
  },
  {
    question: "What is your approach to improving hospital operations?",
    answer: "We adopt a comprehensive approach that focuses on enhancing operational efficiency, patient satisfaction, and resource optimization. This includes workflow analysis, strategic planning, and the implementation of best management practices."
  },
  {
    question: "What makes SHPL different from other hospital consultancy firms?",
    answer: "SHPL stands out due to its holistic approach, experienced team, focus on evidence-based strategies, and proven expertise in improving hospital operations, from management processes to patient experience."
  },
  {
    question: "Can you help us improve our hospital’s patient footfall?",
    answer: "Yes, SHPL specializes in improving patient footfall by enhancing service quality, optimizing appointment systems, implementing patient-centric practices, and boosting hospital reputation through strategic planning."
  },
  {
    question: "How can SHPL help my business?",
    answer: "We specialize in performance management, data-driven decision-making, and strategic business solutions to help companies optimize operations and drive growth, all at a lower cost than an in-house setup."
  },
  {
    question: "How to know which services SHPL Care Network provides?",
    answer: "SHPL Care Network's current portfolio encompasses healthcare, hospitality, construction, and many more industries. Reach out to us; surely we can assist you with your growth."
  },
  {
    question: "Who can benefit from your consultancy services?",
    answer: "We currently cater to healthcare, hospitality, construction, and many more industries. Anyone starting or struggling with their business can reach out."
  },
  {
    question: "Do you assist with digital transformation in hospitals?",
    answer: "Absolutely! We help hospitals implement modern technologies like electronic medical records (EMRs), telehealth solutions, and automated systems to enhance operational efficiency and patient care."
  },
  {
    question: "How can I reach SHPL for hospital management consultancy services?",
    answer: "To reach SHPL Care Network, click on the Contact Us tab and fill out the application form available there."
  },
  {
    question: "How can SHPL assist with medical equipment procurement and maintenance?",
    answer: "We guide hospitals in procuring advanced medical equipment by assessing needs, recommending trusted suppliers, and ensuring proper equipment maintenance protocols to enhance longevity and performance."
  },
  {
    question: "How does SHPL Group contribute to the community?",
    answer: "At SHPL Group, we believe in creating meaningful change through our CSR initiatives. From providing free medical services to underserved communities to supporting education and championing environmental sustainability, our mission goes beyond business—we strive to uplift, empower, and inspire a brighter future for all."
  }
];

export default function FAQsPage() {
  return (
    <>
      <Navbar data={site} />
      <main>
        <section className="page-banner">
          <div className="container position-relative">
            <span className="since-chip">Find Useful</span>
            <h1>Question &amp; Answer</h1>
            <p className="fs-5 mt-3 mb-0">Check our FAQs for quick answers to frequently asked questions we receive.</p>
            <p className="mb-0 mt-2">
              If you have other questions, tap on <Link href="/contact-us/">Contact Us</Link>.
            </p>
          </div>
        </section>

        <section>
          <div className="container">
            <h2 className="section-title mb-5">Frequently Asked Questions</h2>
            <div className="faq-list">
              {questions.map(({ question, answer }, index) => (
                <details className="faq-item" key={question}>
                  <summary>
                    <span className="faq-number">Q{index + 1}.</span> {question}
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section-sage">
          <div className="container">
            <div className="v-panel d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-4">
              <div>
                <h2 className="h2 mb-2">For More Information About Us</h2>
                <p className="mb-0">Get in touch with the SHPL Care Network team.</p>
              </div>
              <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-3">
                <a className="fs-5 fw-semibold text-nowrap" href="tel:+919823384548">
                  <Phone size={18} className="me-2" />+91 9823384548
                </a>
                <Link className="btn btn-shpl" href="/contact-us/">Get In Touch</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer data={site} />
    </>
  );
}
