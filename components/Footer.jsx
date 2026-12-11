import { MapPin, Phone, Mail } from "lucide-react";
import Link from "next/link";

export default function Footer({ data }) {
  const { brand, contact } = data;
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about/" },
    { label: "Careers", href: "/careers/" },
    { label: "Contact Us", href: "/contact-us/" }
  ];
  const verticalLinks = [
    { label: "Shravan Multispeciality Hospital & Kidney Institute", href: "/kidney-care-hospital-nagpur/" },
    { label: "Pugalia Nursing Home", href: "/pugalia-nursing-home/" },
    { label: "KPK Medical Agency Pharmacy", href: "/kpk-medical-agency-pharmacy/" },
    { label: "Neevarran Laundry", href: "/neevarran-laundry/" },
    { label: "SHPL Management Consultancy", href: "/shpl-management-consultancy/" }
  ];
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="row g-5">
          <div className="col-md-6 col-lg-4">
            <h4 className="h3 mb-3">{brand.name}</h4>
            <p className="fw-semibold">Healthcare, Pharmacy &amp; Food Services</p>
            <p className="mb-2">{contact.footerNote}</p>
            <p><MapPin size={16} className="me-2" />Plot no. 495, Nandanvan Main Road Nagpur, Maharashtra 440024</p>
            <Link href="/contact-us/" className="btn btn-shpl mt-2">Get In Touch</Link>
          </div>
          <div className="col-6 col-md-3 col-lg-2">
            <h5 className="mb-3">Quick Links</h5>
            <ul className="list-unstyled d-grid gap-2">
              {quickLinks.map((link) => <li key={link.label}><Link href={link.href}>{link.label}</Link></li>)}
            </ul>
          </div>
          <div className="col-6 col-md-4 col-lg-2">
            <h5 className="mb-3">Verticals</h5>
            <ul className="list-unstyled d-grid gap-2">
              {verticalLinks.map((link) => <li key={link.label}><Link href={link.href}>{link.label}</Link></li>)}
            </ul>
          </div>
          <div className="col-6 col-md-4 col-lg-2">
            <h5 className="mb-3">Contact</h5>
            <p><Phone size={16} className="me-2" /><a href={`tel:${brand.phone}`}>{brand.phone}</a></p>
            <p><Mail size={16} className="me-2" /><a href={`mailto:${brand.email}`}>{brand.email}</a></p>
          </div>
          <div className="col-md-6 col-lg-2">
            <h5 className="mb-3">Subscribe Us</h5>
            <p>Subscribe Us &amp; Receive Our Offers and Updates in Your Inbox Directly.</p>
            <small>We do not share your email id.</small>
          </div>
        </div>
        <hr className="footer-rule my-5" />
        <div className="d-flex flex-column flex-md-row justify-content-between gap-2">
          <small>© {new Date().getFullYear()} {brand.name}. All rights reserved.</small>
          <small>Design &amp; Developed by WeDo.</small>
        </div>
      </div>
    </footer>
  );
}
