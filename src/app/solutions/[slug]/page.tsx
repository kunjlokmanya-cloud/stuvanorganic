import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const topics: Record<string, { title: string; description: string }> = {
  "soil-health": { title: "Soil health", description: "An information space for verified resources related to soil health and agricultural practice." },
  "plant-nutrition": { title: "Plant nutrition", description: "An information space for confirmed product details and reviewed plant nutrition resources." },
  "crop-development": { title: "Crop development", description: "An information space for reviewed resources related to crop stages and development." },
  "crop-management": { title: "Crop management", description: "An information space for verified crop-care resources and technical guidance." },
};

export function generateStaticParams() {
  return Object.keys(topics).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const topic = topics[slug];
  return topic ? { title: topic.title, description: topic.description } : {};
}

export default async function SolutionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = topics[slug];
  if (!topic) notFound();

  return (
    <>
      <section className="page-hero"><div className="container"><Link className="back-link" href="/solutions"><ArrowLeft size={15} /> All solutions</Link><span className="eyebrow">Agricultural solutions</span><h1>{topic.title}</h1><p>{topic.description}</p></div></section>
      <section className="section"><div className="container detail-content"><div><h2>Information with care</h2><p>This page is a framework for STUVAN-reviewed agricultural resources. Specific recommendations, product suitability and application details will not be published without technical approval.</p><div className="notice">Content for this topic is pending client confirmation.</div></div><aside className="detail-aside"><span className="eyebrow">Need more information?</span><h2>Talk to the STUVAN team.</h2><p>Share your question and the team can guide you to the right information.</p><Link className="button" href="/contact">Make an enquiry <ArrowUpRight size={16} /></Link></aside></div></section>
    </>
  );
}
