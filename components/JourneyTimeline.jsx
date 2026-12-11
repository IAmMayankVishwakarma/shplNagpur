"use client";
import { motion } from "framer-motion";

export default function JourneyTimeline({ data }) {
  return (
    <div className="container pt-5">
      <h3 className="h2 mb-4">Company Timeline</h3>
      <div className="timeline ms-2">
        {data.timeline.map((t, i) => (
          <motion.div key={`${t.year}-${t.title}`} className="timeline-item"
            initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: i * 0.08 }}>
            <div className="timeline-year">{t.year}</div>
            <h4 className="h5 mb-1">{t.title}</h4>
            <p className="mb-0 lead-narrow">{t.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
