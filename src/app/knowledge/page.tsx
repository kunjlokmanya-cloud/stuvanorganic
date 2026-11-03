import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Download, MessageCircleQuestion } from "lucide-react";

export const metadata: Metadata = {
  title: "Knowledge Centre",
  description: "Agricultural articles, downloads and FAQs from STUVAN ORGANICS LLP.",
};

const resources = [
  { title: "Articles", text: "Agricultural reading and educational resources reviewed before publication.", icon: BookOpen },
  { title: "Downloads", text: "Technical documents and product resources supplied and approved by STUVAN.", icon: Download },
  { title: "FAQs", text: "Answers to common product and business questions.", icon: MessageCircleQuestion },
];

export default function KnowledgePage() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">Knowledge centre</span><h1>Resources you can return to.</h1><p>A home for reviewed agricultural information, technical documents and answers to common questions.</p></div></section>
      <section className="section"><div className="container"><div className="grid-3 resource-grid">{resources.map(({ title, text, icon: Icon }) => <article className="resource-card" key={title}><span className="resource-icon"><Icon size={22} /></span><h2>{title}</h2><p>{text}</p><span className="resource-pending">Content pending confirmation</span></article>)}</div><div className="resource-note"><div><span className="eyebrow">Editorial standard</span><h2>Practical information, reviewed first.</h2><p>We will not automatically publish generic or unreviewed agricultural advice.</p></div><Link className="button button-outline" href="/contact">Ask a question <ArrowUpRight size={16} /></Link></div></div></section>
    </>
  );
}
