import {localizeTree} from '@/lib/i18n';
import {getLocale,localizedMetadata} from '@/lib/server/locale';
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
export async function generateMetadata() {
    return localizedMetadata(pageMetadata("Candidate Support", "Guidance for ARMS applicants and workers.", "/candidate-support"));
}
export default async function CandidateSupport() { return localizeTree(<><section className="page-hero container"><p className="eyebrow">FOR APPLICANTS AND WORKERS</p><h1>Support at every<br /><span>step.</span></h1><p className="lead">Find a vacancy, check an assignment detail or ask about a shift or payslip.</p></section><section className="section container"><div className="service-grid"><article className="service-card"><h2>Applying for work</h2><p>Browse openings and review the details published for each verified role.</p><Link className="text-link" href="/jobs">Explore Jobs ↗</Link></article><article className="service-card"><h2>Future opportunities</h2><p>Learn what to check when comparing a regular shift, a fixed-term project or gig work.</p><Link className="text-link" href="/career">Career ↗</Link></article><article className="service-card"><h2>Employment & payroll queries</h2><p>For a shift or attendance question, start with your site supervisor. For a payslip or payment question, contact the payroll team named in your employment documents. If you are unsure whom to ask, contact ARMS.</p><Link className="text-link" href="/contact">Contact ARMS ↗</Link></article></div></section></>, await getLocale()); }
