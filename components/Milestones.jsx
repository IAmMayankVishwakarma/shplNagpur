"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

function Counter({ to, suffix, plain }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref} className="stat-num">{plain ? n : n.toLocaleString("en-IN")}{suffix}</span>;
}

export default function Milestones({ data }) {
  return (
    <div className="container pb-5">
      <h2 className="section-title mb-3">Milestones</h2>
      <p className="lead-narrow mb-5">That inspire and validate our journey</p>
      <div className="row g-4">
        {data.milestones.map((m) => (
          <div className="col-6 col-lg-3" key={m.label}>
            <Counter to={m.value} suffix={m.suffix} plain={m.plain} />
            <p className="mt-2 mb-0">{m.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
