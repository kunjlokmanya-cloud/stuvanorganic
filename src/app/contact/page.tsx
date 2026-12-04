import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageSquareText } from "lucide-react";
import { companyAddress } from "@/data/site-profile";

export const metadata: Metadata = {
  title: "Contact STUVAN",
  description:
    "Contact STUVAN ORGANICS LLP for product, dealer and agricultural business enquiries.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">Contact STUVAN</span><h1>How can we help?</h1><p>Reach out for product information, technical enquiries, bulk requirements or business opportunities.</p></div></section>
      <section className="section"><div className="container contact-layout"><div className="contact-copy"><span className="eyebrow">Get in touch</span><h2 className="section-title">Start a conversation.</h2><p className="section-intro">Reach out for product information, bulk requirements or business opportunities.</p><a className="contact-email-card" href="mailto:info@stuvanorganics.com"><span><Mail size={21} /></span><div><small>Email</small><strong>info@stuvanorganics.com</strong></div><ArrowUpRight size={18} /></a><div className="contact-address"><MapPin size={20} /><div><small>Office address</small><address>{companyAddress}</address></div></div><div className="notice">For agricultural advice, include the product name and your question. Do not rely on unverified product or application information.</div></div><div className="contact-aside"><span className="contact-aside-icon"><MessageSquareText size={23} /></span><h3>Choose the right enquiry</h3><p>Separate routes help us direct your message.</p><div className="contact-route"><Link href="/products">Product information <ArrowUpRight size={15} /></Link><Link href="/dealers">Bulk or dealer enquiry <ArrowUpRight size={15} /></Link><Link href="/solutions">Agricultural solutions <ArrowUpRight size={15} /></Link></div></div></div></section>
    </>
  );
}
