import { localizeTree } from "@/lib/i18n";
import { getLocale, localizedMetadata } from "@/lib/server/locale";
import { pageMetadata } from "@/lib/metadata";
import { privacyNotice } from "@/content/privacy";
import Link from "next/link";
import { getTallyEnquiry } from "@/lib/tally-enquiry";
import LeadForm from "@/components/LeadForm";

export async function generateMetadata() {
  return localizedMetadata(pageMetadata("Hire Workforce", "Discuss staffing, shift coverage and payroll support for your site with ARMS Talent Partners.", "/hire-workforce"));
}

export default async function Hire() {
  const enquiry = getTallyEnquiry();
  return localizeTree(
    <>
      <section className="page-hero container">
        <p className="eyebrow">FOR EMPLOYERS</p>
        <h1>Build a workforce<br /><span>ready for what’s next.</span></h1>
        <p className="lead">Tell us where the work takes place, which roles you need and when each shift starts. We can discuss recruitment, deployment and payroll support for your site.</p>
        {enquiry && <a className="button button-dark" href="#staffing-enquiry">Send a staffing enquiry ↗</a>}
        {!enquiry && <a className="button button-dark" href={`mailto:${privacyNotice.privacyEmail}?subject=${encodeURIComponent("Workforce staffing enquiry")}`}>Email ARMS about staffing ↗</a>}
      </section>
      <section className="section section-tint"><div className="container narrow">
        <h2>What to include in your enquiry</h2>
        <ul className="feature-list">
          <li>Your industry, worksite and target start date</li>
          <li>The roles and number of people you need on each shift</li>
          <li>Any skills, licences or experience the work requires</li>
          <li>Whether you need ARMS to manage payroll or support your payroll team</li>
        </ul>
        <p>Send your staffing brief to <a className="text-link" href={`mailto:${privacyNotice.privacyEmail}`}>{privacyNotice.privacyEmail}</a>. Please leave out worker records, CVs and identity documents.</p>
        {!enquiry && <LeadForm kind="employer" />}
      </div></section>
      {enquiry && <section className="section container narrow staffing-enquiry" id="staffing-enquiry" aria-labelledby="staffing-enquiry-title">
        <h2 id="staffing-enquiry-title">Staffing enquiry</h2>
        <p>We use Tally to collect your details so ARMS can respond to your staffing request.</p>
        <p><Link href="/privacy#staffing-enquiries" className="text-link">Read our privacy notice</Link></p>
        <iframe className="staffing-enquiry-frame" src={enquiry.embedUrl} title="ARMS staffing enquiry form" loading="lazy" referrerPolicy="no-referrer" />
        <a className="text-link" href={enquiry.formUrl}>Open the form on Tally ↗</a>
      </section>}
    </>, await getLocale(),
  );
}
