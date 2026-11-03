import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Wheat } from "lucide-react";

export const metadata: Metadata = {
  title: "Crop Guide",
  description: "Crop-wise agricultural resources from STUVAN ORGANICS LLP.",
};

const crops = ["Cotton", "Groundnut", "Wheat", "Cumin", "Castor", "Banana", "Chilli", "Vegetables"];

export default function CropGuidePage() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">Crop guide</span><h1>Explore resources by crop.</h1><p>A crop-wise structure for reviewed information, technical resources and relevant STUVAN products when confirmed.</p></div></section>
      <section className="section"><div className="container"><div className="crop-intro"><span className="crop-intro-icon"><Wheat size={23} /></span><div><h2>Crop topics are being planned</h2><p>The crop names below are examples from the website blueprint, not confirmation of STUVAN product suitability or coverage.</p></div></div><div className="crop-topic-grid">{crops.map((crop, index) => <div className="crop-topic" key={crop}><span>0{index + 1}</span><strong>{crop}</strong><small>Coverage pending confirmation</small></div>)}</div><div className="notice">No crop-specific recommendations, dosage, application guidance or product links are available until approved by STUVAN’s technical team.</div><div className="crop-contact"><p>Looking for verified information?</p><Link className="inline-link" href="/contact">Contact STUVAN <ArrowRight size={16} /></Link></div></div></section>
    </>
  );
}
