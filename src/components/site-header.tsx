import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Search, ShoppingBag } from "lucide-react";

const links = [
  ["About Us", "/about"],
  ["Solutions", "/solutions"],
  ["Products", "/products"],
  ["Crop Guide", "/crop-guide"],
  ["Knowledge", "/knowledge"],
  ["Contact", "/contact"],
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner container">
        <Link className="brand" href="/" aria-label="STUVAN Organics home">
          <Image
            className="brand-logo"
            src="/stuvan-logo.png"
            alt=""
            width={3375}
            height={2250}
            priority
          />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, href]) => (
            <Link href={href} key={href}>{label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link className="icon-button header-icon" href="/products" aria-label="Search products">
            <Search size={18} />
          </Link>
          <Link className="icon-button header-icon cart-icon" href="/cart" aria-label="Shopping cart">
            <ShoppingBag size={18} />
          </Link>
          <Link className="button header-cta" href="/contact">
            Enquire Now <ArrowUpRight size={16} />
          </Link>
          <details className="mobile-menu">
            <summary aria-label="Open navigation menu"><span></span><span></span><span></span></summary>
            <nav aria-label="Mobile navigation">
              {links.map(([label, href]) => (
                <Link href={href} key={href}>{label}</Link>
              ))}
              <Link href="/cart">Shopping Cart</Link>
              <Link href="/contact">Enquire Now</Link>
            </nav>
          </details>
        </div>
      </div>
      <div className="header-rule" />
    </header>
  );
}
