import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container empty-state not-found">
        <span className="eyebrow">Page not found</span>
        <h1>This page isn’t available.</h1>
        <p>It may have moved, or its content may not have been published yet.</p>
        <Link className="button" href="/">Return home</Link>
      </div>
    </section>
  );
}
