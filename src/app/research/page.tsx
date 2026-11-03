import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileSearch, Image as GalleryIcon, Sprout } from "lucide-react";

export const metadata: Metadata = {
  title: "Research & Field Results",
  description: "Verified research and field material from STUVAN ORGANICS LLP.",
};

export default function ResearchPage() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">Research &amp; field results</span><h1>Evidence deserves context.</h1><p>This section will share documented and reviewed research material when supplied by STUVAN.</p></div></section>
      <section className="section"><div className="container"><div className="research-empty"><span className="research-empty-icon"><FileSearch size={27} /></span><h2>No reports or field results are published yet.</h2><p>We will not create or imply trial outcomes, farmer success stories or research findings without supporting material and approval.</p><Link className="inline-link" href="/contact">Contact STUVAN <ArrowRight size={16} /></Link></div><div className="research-types"><div><Sprout size={20} /><strong>Field trials</strong><span>Awaiting approved reports</span></div><div><FileSearch size={20} /><strong>Success stories</strong><span>Awaiting genuine, approved material</span></div><div><GalleryIcon size={20} /><strong>Gallery</strong><span>Awaiting client-supplied photographs</span></div></div></div></section>
    </>
  );
}
