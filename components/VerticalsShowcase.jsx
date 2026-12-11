"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import * as Icons from "lucide-react";

export default function VerticalsShowcase({ data }) {
  const [active, setActive] = useState(0);
  const list = data.verticals;
  const v = list[active];
  const Icon = Icons[v.icon] || Icons.Heart;
  return (
    <section className="section-sage" id="verticals">
      <div className="container">
        <h2 className="section-title mb-3">Our Healthcare and Business Verticals</h2>
        <p className="lead-narrow mb-4">Explore the businesses that make up the SHPL Care Network.</p>
        <div className="v-tabs mb-4" role="tablist" aria-label="Healthcare verticals">
          {list.map((x, i) => (
            <button key={x.id} role="tab" id={`tab-${x.id}`} aria-selected={i === active} aria-controls="v-panel"
              className="v-tab" onClick={() => setActive(i)}>{x.tag}</button>
          ))}
        </div>
        <div className="row g-4">
          <div className="col-lg-8">
            <AnimatePresence mode="wait">
              <motion.div key={v.id} id="v-panel" role="tabpanel" aria-labelledby={`tab-${v.id}`} className="v-panel"
                initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.3 }}>
                <div className="v-icon mb-4"><Icon size={30} /></div>
                <h3 className="h2 mb-3">{v.name}</h3>
                {v.headline ? <h4 className="h5 text-success mb-3">{v.headline}</h4> : null}
                <p className="fs-5 lead-narrow">{v.text}</p>
                <a href={v.href || "#contact"} className="btn btn-shpl mt-3">Read More</a>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="col-lg-4 d-none d-lg-flex flex-column gap-2">
            {list.map((x, i) => (
              <button key={x.id} className="v-mini" onClick={() => setActive(i)} tabIndex={-1} aria-hidden="true"
                style={i === active ? { borderColor: "var(--shpl-green)" } : undefined}>
                <strong className="d-block small" style={{ color: "var(--shpl-ink)" }}>{x.name}</strong>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
