import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Building2, PackageCheck, Store } from "lucide-react";

export const metadata: Metadata = {
  title: "Dealer & Distributor Enquiries",
  description: "Business and bulk purchase enquiries for STUVAN ORGANICS LLP.",
};

const enquiryTypes = [
  { title: "Dealership", text: "Share your business details and location to enquire about becoming a dealer.", icon: Store },
  { title: "Distribution", text: "Discuss distribution opportunities and business requirements with the STUVAN team.", icon: Building2 },
  { title: "Bulk purchase", text: "Request a quotation for bulk requirements. Pricing and availability require confirmation.", icon: PackageCheck },
];

export default function DealersPage() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">Business with STUVAN</span><h1>Let’s talk about working together.</h1><p>Dealer, distributor and bulk purchase enquiries have a separate path from retail shopping.</p></div></section>
      <section className="section"><div className="container"><div className="grid-3 enquiry-type-grid">{enquiryTypes.map(({ title, text, icon: Icon }) => <article className="enquiry-type-card" key={title}><span><Icon size={22} /></span><h2>{title}</h2><p>{text}</p><Link className="inline-link" href={`mailto:info@stuvanorganics.com?subject=${encodeURIComponent(`${title} enquiry - STUVAN ORGANICS LLP`)}`}>Email an enquiry <ArrowUpRight size={16} /></Link></article>)}</div><div className="notice dealer-note">Please include your name, business name, phone number, city/state, business type, product interest and estimated quantity in your email. A secure online enquiry form and admin follow-up workflow require backend configuration and are not active yet.</div></div></section>
      <section className="partner-cta dealer-cta"><div className="container partner-cta-inner"><div><span className="eyebrow eyebrow-light">Contact for business enquiries</span><h2>Tell us what you’re looking for.</h2><p>Send your requirements by email to the STUVAN team.</p></div><Link className="button button-gold" href="mailto:info@stuvanorganics.com?subject=Business%20enquiry%20-%20STUVAN%20ORGANICS%20LLP">Email STUVAN <ArrowUpRight size={17} /></Link></div></section>
    </>
  );
}
