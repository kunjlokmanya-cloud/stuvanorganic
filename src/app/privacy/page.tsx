import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy information for STUVAN ORGANICS LLP website visitors.",
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">Privacy</span><h1>Privacy information</h1><p>This development website does not currently collect or store enquiry submissions.</p></div></section>
      <section className="section"><div className="container legal-content"><h2>Contact by email</h2><p>If you choose to email STUVAN, your message is handled by your email provider and the recipient’s mail service. Do not include sensitive personal information in an enquiry.</p><h2>Future website services</h2><p>Online forms, accounts, analytics, cookies, payment processing and order management are not active. A complete privacy notice must be reviewed and published before those services are enabled.</p><h2>Questions</h2><p>For privacy questions, contact <a href="mailto:info@stuvanorganics.com">info@stuvanorganics.com</a>.</p></div></section>
    </>
  );
}
