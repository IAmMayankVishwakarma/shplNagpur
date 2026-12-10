"use client";
import Navbar from "./Navbar";
import Hero from "./Hero";
import VerticalsShowcase from "./VerticalsShowcase";
import Milestones from "./Milestones";
import JourneyTimeline from "./JourneyTimeline";
import AboutVentures from "./AboutVentures";
import Footer from "./Footer";

export default function HomeClient({ data }) {
  const s = data.site;
  return (
    <>
      <Navbar data={s} />
      <main>
        <Hero data={s} />
        <VerticalsShowcase data={s} />
        <section className="section-forest" id="journey">
          <Milestones data={s} />
          <JourneyTimeline data={s} />
        </section>
        <AboutVentures data={s} />
      </main>
      <Footer data={s} />
    </>
  );
}
