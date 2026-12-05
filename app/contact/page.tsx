import Link from "next/link";
import { localizeTree } from "@/lib/i18n";
import { getLocale, localizedMetadata } from "@/lib/server/locale";
import { privacyNotice } from "@/content/privacy";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return localizedMetadata(pageMetadata("Contact", "Connect with ARMS Talent Partners about staffing, jobs or candidate support.", "/contact"));
}

export default async function Contact() {
  return localizeTree(
    <>
      <section className="page-hero container">
        <p className="eyebrow">CONTACT ARMS TALENT PARTNERS</p>
        <h1>Contact ARMS</h1>
        <p className="lead">Email us about a staffing requirement, a published role or a question about your assignment.</p>
        <a className="text-link" href={`mailto:${privacyNotice.privacyEmail}`}>{privacyNotice.privacyEmail}</a>
      </section>
      <section className="section section-tint"><div className="container audience-grid">
        <article className="audience-card">
          <p className="eyebrow">BUSINESS ENQUIRIES</p>
          <h2>Looking for a workforce partner?</h2>
          <p>Include the work location, roles, headcount and shift times so we can discuss the support you need.</p>
          <Link href="/hire-workforce" className="text-link">Plan your staffing enquiry ↗</Link>
        </article>
        <article className="audience-card">
          <p className="eyebrow">CANDIDATES &amp; SUPPORT</p>
          <h2>Looking for work or assistance?</h2>
          <p>Check current openings or find out who to contact about attendance, shifts and pay.</p>
          <Link href="/candidate-support" className="text-link">Candidate Support ↗</Link>
        </article>
      </div></section>
      <section className="section container narrow contact-details">
        <h2>Business address</h2><p><strong>{privacyNotice.legalOperator}</strong></p>
        <address>{privacyNotice.businessAddress}</address>
        <p>Please do not email CVs, identity documents or bank details. For a privacy question, use the contact details in our privacy notice.</p>
        <Link className="text-link" href="/privacy">Privacy and data requests ↗</Link>
      </section>
    </>, await getLocale(),
  );
}
