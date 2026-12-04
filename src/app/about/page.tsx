import type { Metadata } from "next";
import Image from "next/image";
import {
  FileCheck2,
  Leaf,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import {
  associatedVentures,
  credentials,
  teamMembers,
} from "@/data/site-profile";

export const metadata: Metadata = {
  title: "About STUVAN ORGANICS LLP",
  description:
    "Learn about STUVAN ORGANICS LLP, its agriculture-first focus and associated business ventures.",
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
          <div className="about-heading"><span className="eyebrow">Company profile</span><h2 className="section-title">An agriculture-focused corporate presence.</h2></div>
          <div className="about-copy"><p>STUVAN ORGANICS LLP presents an accessible point of contact for agricultural products, information and business enquiries.</p><p>The company website is structured around clear agricultural communication, responsible presentation of verified information and direct routes for farmers, dealers and business partners to connect with STUVAN.</p></div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <span className="eyebrow">Our principles</span><h2 className="section-title">Designed around trust and clarity.</h2>
          <div className="grid-3 pillar-grid">{pillars.map(({ icon: Icon, title, text }) => <article className="pillar-card" key={title}><span className="pillar-icon"><Icon size={22} /></span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-topline">
            <div>
              <span className="eyebrow">Leadership</span>
              <h2 className="section-title">Our Leadership</h2>
              <p className="section-intro">Experience. Innovation. Research. Sustainability.</p>
            </div>
          </div>
          <div className="leadership-grid">
            {teamMembers.map((member) => (
              <article className="leader-card" key={member.name} tabIndex={0}>
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
                />
                <div className="leader-card-overlay">
                  <h3>{member.name}</h3>
                  <strong>{member.title}</strong>
                  <span>{member.role}</span>
                  <p>{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <div className="credentials-heading">
            <div>
              <span className="eyebrow">Credentials</span>
              <h2 className="section-title">Registration and regulatory status</h2>
            </div>
            <p>Approved registration and regulatory credential status.</p>
          </div>
          <div className="grid-3 credentials-grid">
            {credentials.map((credential) => (
              <article className="credential-card" key={credential.name}>
                <span className="credential-icon"><FileCheck2 size={21} /></span>
                <h3>{credential.name}</h3>
                <span className="credential-status">{credential.status}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-topline">
            <div>
              <span className="eyebrow">STUVAN ecosystem</span>
              <h2 className="section-title">Associated business ventures</h2>
              <p className="section-intro">STUVAN ORGANICS LLP remains the primary identity of this website.</p>
            </div>
          </div>
          <div className="grid-3 ventures-grid">
            {associatedVentures.map((venture) => (
              <article className="venture-card" key={venture.name}>
                <div className="venture-logo">
                  <Image
                    src={venture.image}
                    alt={venture.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
                  />
                </div>
                <div className="venture-card-copy">
                  <h3>{venture.name}</h3>
                  <p>{venture.vertical}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="association-note">The names above are presented as associated business ventures. Registered relationships and corporate ownership will be described only after confirmation.</p>
        </div>
      </section>
    </>
  );
}
