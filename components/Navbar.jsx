"use client";
import { useEffect, useState } from "react";
import { Phone, Mail, Clock } from "lucide-react";
import Link from "next/link";

export default function Navbar({ data }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const { brand, nav, cta } = data;
  return (
    <>
      <div className="utility-bar d-none d-md-block">
        <div className="container d-flex justify-content-between">
          <span><Clock size={14} className="me-1" />{brand.hours}</span>
          <span className="d-flex gap-4">
            <a href={`tel:${brand.phone}`}><Phone size={14} className="me-1" />{brand.phone}</a>
            <a href={`mailto:${brand.email}`}><Mail size={14} className="me-1" />{brand.email}</a>
          </span>
        </div>
      </div>
      <nav className={`navbar navbar-expand-lg glass-nav ${scrolled ? "scrolled" : ""}`} aria-label="Primary">
        <div className="container">
          <Link className="navbar-brand" href="/">
            <img src={brand.logo} alt={brand.name} height="46" />
          </Link>
          <button className="navbar-toggler border-0" data-bs-toggle="collapse" data-bs-target="#nav" aria-controls="nav" aria-label="Toggle menu">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="nav">
            <ul className="navbar-nav mx-auto">
              {nav.map((n) => (
                <li className="nav-item" key={n.label}>
                  <Link className="nav-link px-3" href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
            <Link className="btn btn-shpl" href={cta.href}>{cta.label}</Link>
          </div>
        </div>
      </nav>
    </>
  );
}
