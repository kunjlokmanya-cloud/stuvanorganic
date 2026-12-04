import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Agricultural Product Catalogue",
  description:
    "View approved STUVAN ORGANICS LLP agricultural products and make a product enquiry.",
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
          {products.length > 0 ? (
            <div className="grid-3 product-grid">
              {products.map((product) => (
                <article className="product-card" key={product.name}>
                  <div className="product-card-image" aria-hidden="true" />
                  <div className="product-card-content">
                    <span>{product.category}</span>
                    <h2>{product.name}</h2>
                    <p>{product.description}</p>
                    {product.packaging?.length ? <small>Packaging: {product.packaging.join(", ")}</small> : null}
                    {product.sizes?.length ? <small>Available sizes: {product.sizes.join(", ")}</small> : null}
                    <Link className="inline-link" href="/contact">Make an enquiry <ArrowUpRight size={15} /></Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
          <div className="empty-state products-empty">
            <span className="empty-leaf"><Search size={21} /></span>
            <h3>No products published yet</h3>
            <p>We’re preparing the catalogue with approved information. Contact STUVAN for product or bulk-purchase enquiries.</p>
            <div className="empty-actions">
              <Link className="button" href="/contact">Product enquiry <ArrowUpRight size={16} /></Link>
              <Link className="button button-outline" href="/dealers">Bulk &amp; dealer enquiry <ArrowUpRight size={16} /></Link>
            </div>
          </div>
          )}
        </div>
      </section>
    </>
  );
}
