import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Sprout } from "lucide-react";
import { companyAddress } from "@/data/site-profile";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link className="brand brand-inverse" href="/">
            <Image
              className="brand-logo"
              src="/stuvan-logo.png"
              alt="STUVAN Organics home"
              width={3375}
              height={2250}
            />
          </Link>
          <p>Agricultural products and practical information for farmers and agricultural businesses.</p>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          <Link href="/about">About us</Link>
          <Link href="/solutions">Agricultural solutions</Link>
          <Link href="/products">Our products</Link>
          <Link href="/crop-guide">Crop guide</Link>
        </div>
        <div className="footer-column">
          <h2>Resources</h2>
          <Link href="/knowledge">Knowledge centre</Link>
          <Link href="/research">Research &amp; field results</Link>
          <Link href="/dealers">Dealer &amp; distributor</Link>
          <Link href="/contact">Contact us</Link>
        </div>
        <div className="footer-contact">
          <span className="eyebrow eyebrow-light">Let’s connect</span>
          <p>For product, business and general enquiries, get in touch with the STUVAN team.</p>
          <address className="footer-address">{companyAddress}</address>
          <Link className="footer-link" href="/contact">Contact STUVAN <ArrowUpRight size={16} /></Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} STUVAN ORGANICS LLP</span>
        <span className="footer-note"><Sprout size={14} /> Information published subject to confirmation</span>
        <Link href="/privacy">Privacy</Link>
      </div>
    </footer>
  );
}
