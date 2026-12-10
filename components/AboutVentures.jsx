"use client";
import { Target, Eye, Sparkles } from "lucide-react";

export default function AboutVentures({ data }) {
  const a = data.about;
  return (
    <section id="about">
      <div className="container">
        <div className="row g-4 mb-5">
          <div className="col-md-6"><Target className="text-success mb-3" />
            <h3 className="h3">Mission</h3><p>{a.mission}</p></div>
          <div className="col-md-6"><Eye className="text-success mb-3" />
            <h3 className="h3">Vision</h3><p>{a.vision}</p></div>
        </div>
        <h3 className="h4 mb-3">Organisations we work with</h3>
        <div className="row g-3 mb-5">
          {a.clients.map((c) => (
            <div className="col-6 col-md-3" key={c}>
              {c.startsWith("/") ? <img src={c} alt="" className="img-fluid" /> : <div className="logo-slot">{c}</div>}
            </div>
          ))}
        </div>
        <h3 className="h2 mb-4">Coming next</h3>
        <div className="row g-4">
          {data.upcoming.map((u) => (
            <div className="col-md-6" key={u.name}>
              <div className="glass-card h-100" style={{ background: "var(--shpl-sage)" }}>
                <Sparkles className="text-success mb-2" size={22} />
                <h4 className="h5">{u.name}</h4>
                <p className="mb-0">{u.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
