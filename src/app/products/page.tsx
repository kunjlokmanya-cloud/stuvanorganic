import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";

export const metadata: Metadata = {
  title: "Agricultural Products",
  description: "Browse the STUVAN ORGANICS LLP agricultural product catalogue.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">STUVAN catalogue</span>
          <h1>Agricultural products</h1>
          <p>Product information, clearly organised and shown only after confirmation by STUVAN.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="catalogue-toolbar">
            <label className="search-field">
              <Search size={18} />
              <input aria-label="Search products" type="search" placeholder="Search products" disabled />
            </label>
            <span className="catalogue-count">Catalogue information pending</span>
          </div>
          <div className="notice catalogue-notice">
            Product names, categories, photographs, prices, pack sizes and technical specifications have not yet been supplied for publication. The catalogue will be populated when STUVAN confirms these details.
          </div>
          <div className="empty-state products-empty">
            <span className="empty-leaf"><Search size={21} /></span>
            <h3>No products published yet</h3>
            <p>We’re preparing the catalogue with approved information. Contact STUVAN for product or bulk-purchase enquiries.</p>
            <div className="empty-actions">
              <Link className="button" href="/contact">Product enquiry <ArrowUpRight size={16} /></Link>
              <Link className="button button-outline" href="/dealers">Bulk &amp; dealer enquiry <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
