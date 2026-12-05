import Link from "next/link";
import { localizeTree } from "@/lib/i18n";
import { getLocale, localizedMetadata } from "@/lib/server/locale";
import { pageMetadata } from "@/lib/metadata";
import LeadForm from "@/components/LeadForm";

export async function generateMetadata() {
  return localizedMetadata(pageMetadata("Career", "Explore frontline roles with ARMS and see what to check when choosing a shift, project or gig assignment.", "/career"));
}

export default async function Career() {
  return localizeTree(
    <>
      <section className="page-hero container">
        <p className="eyebrow">FOR JOB SEEKERS</p>
        <h1>Bring your skills.<br /><span>Find possibilities.</span></h1>
        <p className="lead">Explore work in warehouses, transport, cafés and gig teams. Visit the jobs page to see which roles are open and where they are based.</p>
        <Link className="button button-dark" href="/jobs">Find Jobs ↗</Link>
      </section>
      <section className="section section-tint" id="career-profile"><div className="container narrow">
        <h2>Before you choose a role</h2>
        <ul className="feature-list">
          <li>Check the worksite and whether you can reach it for the shift.</li>
          <li>Compare the duties and experience requirements with your skills.</li>
          <li>For a gig or project, confirm the task, duration and pay before accepting.</li>
        </ul>
        <p>Career profile registration is currently closed. Please check the jobs page for new openings and keep your CV and identity documents out of email enquiries.</p>
        <Link href="/candidate-support" className="text-link">Candidate Support ↗</Link>
        <LeadForm kind="talent" />
      </div></section>
    </>, await getLocale(),
  );
}
