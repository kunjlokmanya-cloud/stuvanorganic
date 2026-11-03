import Link from "next/link";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronRight,
  CircleHelp, Leaf, Sprout, Wheat,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const solutions = [
  { n: "01", title: "Soil health", text: "Explore educational information and confirmed products related to soil care.", href: "/solutions/soil-health", icon: Sprout },
  { n: "02", title: "Plant nutrition", text: "Find product details and resources once reviewed and approved by STUVAN.", href: "/solutions/plant-nutrition", icon: Leaf },
  { n: "03", title: "Crop development", text: "Browse practical information organised around crop growth and development.", href: "/solutions/crop-development", icon: Wheat },
  { n: "04", title: "Crop management", text: "Access verified crop-care resources and connect with the STUVAN team.", href: "/solutions/crop-management", icon: CircleHelp },
];

const cropList = ["Cotton", "Groundnut", "Wheat", "Cumin", "Castor", "Banana"];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="container hero-content">
          <span className="hero-kicker"><span /> AGRICULTURAL PRODUCTS &amp; SOLUTIONS</span>
          <h1>Supporting better farming, <em>from soil to harvest.</em></h1>
          <p>Explore agricultural products, practical information and direct support for the people who grow our future.</p>
          <div className="hero-actions">
            <Link className="button button-gold" href="/products">Explore products <ArrowRight size={17} /></Link>
            <Link className="hero-text-link" href="/contact">Talk to our team <ArrowUpRight size={16} /></Link>
          </div>
          <div className="hero-caption"><span className="caption-line" /> A considered approach to agriculture</div>
        </div>
        <div className="hero-side-label" aria-hidden="true">GROWING TOGETHER · STUVAN ORGANICS</div>
      </section>

      <section className="intro-section section">
        <div className="container intro-grid">
          <div className="intro-image-wrap">
            <div className="intro-photo" role="img" aria-label="Rows of crops growing in an agricultural field" />
            <div className="image-note"><Sprout size={18} /><span>Rooted in agriculture</span></div>
          </div>
          <div className="intro-copy">
            <span className="eyebrow">A partner in progress</span>
            <h2 className="section-title">Agriculture deserves clear, useful information.</h2>
            <p>STUVAN ORGANICS LLP is building an accessible place to explore agricultural products, discover practical resources and connect with the team.</p>
            <p>Product specifications and recommendations will be shared here only after confirmation by STUVAN.</p>
            <Link className="inline-link" href="/about">Get to know STUVAN <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-topline">
            <SectionHeading eyebrow="How we help" title="Explore agricultural solutions" description="Browse by the kind of information you’re looking for. Product details and technical guidance are published only when confirmed." />
            <Link className="inline-link section-more" href="/solutions">All solutions <ArrowRight size={16} /></Link>
          </div>
          <div className="solution-grid">
            {solutions.map(({ n, title, text, href, icon: Icon }) => (
              <Link className="solution-card" href={href} key={n}>
                <span className="solution-number">{n}</span>
                <span className="solution-icon"><Icon size={22} strokeWidth={1.6} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="solution-arrow"><ArrowUpRight size={18} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section product-section">
        <div className="container">
          <div className="section-topline">
            <SectionHeading eyebrow="Product catalogue" title="Products, clearly presented." description="A flexible catalogue is being prepared for confirmed STUVAN products and technical details." />
            <Link className="inline-link section-more" href="/products">Visit catalogue <ArrowRight size={16} /></Link>
          </div>
          <div className="catalogue-empty">
            <div className="catalogue-empty-icon"><Leaf size={24} /></div>
            <div><h3>Catalogue information is being confirmed</h3><p>Product names, packaging, specifications and availability will appear here after STUVAN approval.</p></div>
            <Link className="button button-outline" href="/contact">Ask about products <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="crop-band">
        <div className="container crop-band-grid">
          <div className="crop-band-copy">
            <span className="eyebrow eyebrow-light">Find information by crop</span>
            <h2>Start with the crop<br />you care for.</h2>
            <p>Crop pages will bring together reviewed information and relevant STUVAN products when confirmed.</p>
            <Link className="button button-light" href="/crop-guide">Explore crop guide <ArrowRight size={16} /></Link>
          </div>
          <div className="crop-list" aria-label="Proposed crop guide topics">
            {cropList.map((crop, i) => <Link href="/crop-guide" key={crop}><span>0{i + 1}</span>{crop}<ArrowUpRight size={16} /></Link>)}
            <p className="crop-footnote">Topics shown are examples for planning; coverage is pending confirmation.</p>
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="container values-grid">
          <div>
            <span className="eyebrow">Our approach</span>
            <h2 className="section-title">Useful by design.<br />Grounded in facts.</h2>
            <p className="section-intro">Agricultural information should be easy to navigate and clear about what is known.</p>
            <Link className="inline-link" href="/about">More about STUVAN <ArrowRight size={16} /></Link>
          </div>
          <div className="values-list">
            <div><span className="value-check"><Check size={16} /></span><div><h3>Clear product information</h3><p>Technical details belong to the approved product record.</p></div></div>
            <div><span className="value-check"><Check size={16} /></span><div><h3>Guidance with context</h3><p>Crop recommendations require review before publication.</p></div></div>
            <div><span className="value-check"><Check size={16} /></span><div><h3>Easy ways to connect</h3><p>Farmers and business buyers can reach out through dedicated enquiry routes.</p></div></div>
          </div>
        </div>
      </section>

      <section className="section research-section">
        <div className="container research-grid">
          <div>
            <span className="eyebrow">Research &amp; field results</span>
            <h2 className="section-title">Evidence first, always.</h2>
            <p className="section-intro">Documented research and field material will be shared when verified content is available.</p>
          </div>
          <div className="research-note"><span className="research-icon"><Wheat size={21} /></span><div><strong>No reports published yet</strong><p>We won’t present unverified demonstrations or outcomes as research findings.</p><Link className="inline-link" href="/research">About this section <ChevronRight size={16} /></Link></div></div>
        </div>
      </section>

      <section className="partner-cta">
        <div className="container partner-cta-inner">
          <div><span className="eyebrow eyebrow-light">For agricultural businesses</span><h2>Let’s grow the right partnerships.</h2><p>Dealers, distributors and bulk buyers can share their requirements with the STUVAN team.</p></div>
          <Link className="button button-gold" href="/dealers">Business enquiries <ArrowUpRight size={17} /></Link>
          <ArrowDownRight className="cta-decoration" size={76} strokeWidth={.7} aria-hidden="true" />
        </div>
      </section>
    </>
  );
}
