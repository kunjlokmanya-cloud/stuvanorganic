import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CircleAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "Product details pending",
  robots: { index: false, follow: false },
};

export default function ProductPendingPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Link className="back-link" href="/products"><ArrowLeft size={15} /> Product catalogue</Link>
          <span className="eyebrow">Product information</span>
          <h1>Product details are not available yet.</h1>
          <p>STUVAN has not published an approved product record at this address.</p>
        </div>
      </section>
      <section className="section">
        <div className="container product-pending">
          <span><CircleAlert size={23} /></span>
          <div>
            <h2>Information pending confirmation</h2>
            <p>Product name, composition, crop suitability, application instructions, dosage, packaging, price and availability must be confirmed by STUVAN before publication.</p>
            <Link className="button" href="/contact">Ask STUVAN <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
