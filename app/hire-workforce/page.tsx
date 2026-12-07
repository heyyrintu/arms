import { localizeTree } from "@/lib/i18n";
import { getLocale, localizedMetadata } from "@/lib/server/locale";
import { pageMetadata } from "@/lib/metadata";
import { privacyNotice } from "@/content/privacy";
import { getTallyEnquiry } from "@/lib/tally-enquiry";
import LeadForm from "@/components/LeadForm";
import StaffingEnquiry from "@/components/StaffingEnquiry";

export async function generateMetadata() {
  return localizedMetadata(pageMetadata("Hire Workforce", "Discuss staffing, shift coverage and payroll support for your site with ARMS Talent Partners.", "/hire-workforce"));
}

export default async function Hire() {
  const enquiry = getTallyEnquiry();
  const locale = await getLocale();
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
      {enquiry && <StaffingEnquiry enquiry={enquiry} locale={locale} />}
    </>, locale,
  );
}
