"use client";
import { MapPin, Phone, Mail } from "lucide-react";
import Link from "next/link";

export default function Footer({ data }) {
  const { brand, contact, nav } = data;
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-5">
            <h4 className="h3 mb-3">{brand.name}</h4>
            <p className="mb-2">{contact.footerNote}</p>
            <p>Plot no. 495, Nandanvan Main Road, Nagpur, Maharashtra 440024</p>
            <Link href="/contact-us/" className="btn btn-shpl mt-2">Get In Touch</Link>
          </div>
          <div className="col-md-6 col-lg-3">
            <h5 className="mb-3">Explore</h5>
            <ul className="list-unstyled d-grid gap-2">
              {nav.map((n) => <li key={n.label}><Link href={n.href}>{n.label}</Link></li>)}
            </ul>
          </div>
          <div className="col-md-6 col-lg-4">
            <h5 className="mb-3">Visit or call</h5>
            <p><MapPin size={16} className="me-2" />{contact.address}</p>
            <p><Phone size={16} className="me-2" /><a href={`tel:${brand.phone}`}>{brand.phone}</a></p>
            <p><Mail size={16} className="me-2" /><a href={`mailto:${brand.email}`}>{brand.email}</a></p>
          </div>
        </div>
        <hr className="footer-rule my-5" />
        <small>© {new Date().getFullYear()} {brand.name}. All rights reserved.</small>
      </div>
    </footer>
  );
}
