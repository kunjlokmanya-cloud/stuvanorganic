import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sprout, Leaf, Wheat, CircleHelp } from "lucide-react";

export const metadata: Metadata = {
  title: "Agricultural Solutions",
  description: "Explore agriculture-focused information from STUVAN ORGANICS LLP.",
};

const topics = [
  ["soil-health", "Soil health", "Information about soil health and related agricultural topics.", Sprout],
  ["plant-nutrition", "Plant nutrition", "A place for approved product details and plant nutrition resources.", Leaf],
  ["crop-development", "Crop development", "Crop-related information, subject to technical review.", Wheat],
  ["crop-management", "Crop management", "Practical resources and verified guidance when available.", CircleHelp],
] as const;

export default function SolutionsPage() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">Agricultural solutions</span><h1>Find information for the work you do.</h1><p>Explore agriculture-related topics. Technical guidance and product links will be included only after STUVAN review.</p></div></section>
      <section className="section"><div className="container"><div className="grid-2 topic-grid">{topics.map(([slug, title, text, Icon]) => <Link className="topic-card" href={`/solutions/${slug}`} key={slug}><span className="topic-icon"><Icon size={23} /></span><div><h2>{title}</h2><p>{text}</p><span className="inline-link">Explore topic <ArrowRight size={15} /></span></div></Link>)}</div><p className="notice topic-notice">These are content categories for the website. They do not confirm a product range, service offering or specific agricultural recommendation.</p></div></section>
    </>
  );
}
