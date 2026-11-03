import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Leaf, ShieldCheck, Sprout } from "lucide-react";

export const metadata: Metadata = {
  title: "About STUVAN",
  description: "Learn about STUVAN ORGANICS LLP and its agriculture-first digital presence.",
};

const pillars = [
  { icon: Leaf, title: "Agriculture first", text: "The website is structured around agricultural products, crop information and business enquiries." },
  { icon: ShieldCheck, title: "Accuracy matters", text: "Company claims and product information will be published only after client verification." },
  { icon: Sprout, title: "Built to be useful", text: "Clear navigation and practical content help people find the next step." },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container"><span className="eyebrow">About STUVAN</span><h1>A growing digital home for agriculture.</h1><p>STUVAN ORGANICS LLP is shaping an accessible platform for agricultural products, information and business connections.</p></div>
      </section>
      <section className="section">
        <div className="container about-layout">
          <div className="about-heading"><span className="eyebrow">Our company</span><h2 className="section-title">Clear information starts with a clear purpose.</h2></div>
          <div className="about-copy"><p>The public website is being developed to help farmers and agricultural businesses discover product information, find relevant resources and contact STUVAN.</p><p>Detailed company background, leadership profiles, quality commitments and other company credentials will be added after STUVAN provides and approves the source information.</p><div className="notice">Company history, certifications, manufacturing details and performance claims are intentionally not stated until confirmed.</div></div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <span className="eyebrow">Our principles</span><h2 className="section-title">Designed around trust and clarity.</h2>
          <div className="grid-3 pillar-grid">{pillars.map(({ icon: Icon, title, text }) => <article className="pillar-card" key={title}><span className="pillar-icon"><Icon size={22} /></span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="container about-bottom"><div><span className="eyebrow">Business information</span><h2 className="section-title">Details are being confirmed.</h2><p className="section-intro">Official company profile, address and business credentials will be added after approval.</p></div><Link className="button" href="/contact">Contact STUVAN <ArrowRight size={16} /></Link></div>
      </section>
    </>
  );
}
