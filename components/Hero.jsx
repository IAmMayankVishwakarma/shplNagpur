"use client";
import { motion } from "framer-motion";
import { HeartPulse, ShieldCheck } from "lucide-react";

const ease = [0.22, 1, 0.36, 1];
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } };

export default function Hero({ data }) {
  const h = data.hero;
  const icons = [HeartPulse, ShieldCheck];
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="row align-items-center g-5">
          <motion.div className="col-lg-7" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.12 } } }}>
            <motion.div variants={item}><span className="since-chip">{h.since}</span></motion.div>
            <motion.h1 variants={item} className="mt-3 mb-4">{h.title}</motion.h1>
            <motion.p variants={item} className="fs-5 lead-narrow">{h.sub}</motion.p>
            <motion.div variants={item} className="d-flex flex-wrap gap-2 mt-4">
              {h.pills.map((p) => (
                <a key={p.label} className="pill" href={p.href}>{p.label}</a>
              ))}
            </motion.div>
          </motion.div>
          <div className="col-lg-5">
            <div className="hero-visual">
              {h.cards.map((c, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <motion.div key={c.title} className="glass-card"
                    style={i === 0 ? { top: 28, left: 24 } : { bottom: 28, right: 24 }}
                    initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.2, duration: 0.7, ease }}>
                    <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}>
                      <Icon className="text-success mb-2" size={26} />
                      <h3 className="h4 mb-1">{c.title}</h3>
                      <p className="mb-0 small">{c.text}</p>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
