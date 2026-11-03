import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Your STUVAN ORGANICS LLP shopping cart.",
};

export default function CartPage() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">Retail shopping</span><h1>Your cart</h1><p>Retail ordering will be enabled once confirmed products, pricing, stock and payment configuration are available.</p></div></section>
      <section className="section"><div className="container"><div className="empty-state cart-empty"><span className="empty-leaf"><ShoppingBag size={22} /></span><h3>Your cart is empty</h3><p>No products are currently available to add. The catalogue is awaiting approved product and pricing information.</p><Link className="button" href="/products">Explore catalogue <ArrowRight size={16} /></Link></div><p className="cart-note">Online checkout, customer accounts, order history and payment processing are not active in this website foundation.</p></div></section>
    </>
  );
}
