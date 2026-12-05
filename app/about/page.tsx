import {localizeTree} from '@/lib/i18n';
import {getLocale,localizedMetadata} from '@/lib/server/locale';
import Link from 'next/link';
import WorkplaceImage from '@/components/WorkplaceImage';
import { industries } from '@/content/site';
import { pageMetadata } from '@/lib/metadata';
export async function generateMetadata() {
    return localizedMetadata(pageMetadata('About ARMS', 'Our mission, vision and people-first approach to workforce management, gig work and career opportunities.', "/about"));
}
export default async function About() {
    return localizeTree(<>
  <section className="page-hero page-hero-split container">
    <div>
      <p className="eyebrow">ABOUT ARMS TALENT PARTNERS</p>
      <h1>People at the heart.<br /><span>Progress on the horizon.</span></h1>
      <p className="lead">ARMS Talent Partners is a workforce services company based in Gurugram, Haryana. We help businesses staff their sites and coordinate the daily work of warehouse, transport, hospitality and gig teams.</p>
    </div>
    <div className="editorial-frame">
      <WorkplaceImage category="people" variant="feature" sizes="(max-width: 700px) 90vw, (max-width: 900px) 630px, (max-width: 1440px) 40vw, 550px" />
    </div>
  </section>
  <section className="section section-inverse"><div className="container about-purpose"><div className="about-purpose-intro"><p className="eyebrow">OUR PURPOSE</p><h2>Better connections.<br />A stronger tomorrow.</h2><p>ARMS Talent Partners is built around one belief: people deserve clarity, respect and the opportunity to contribute. Businesses need a workforce partner who understands both the task and the people behind it.</p><p>Our approach connects recruitment and deployment with attendance coordination, workforce administration and payroll support under agreed arrangements. Regular roles, project assignments and gig opportunities all start with understanding the work.</p></div><div className="about-mission-vision"><article><p className="eyebrow">OUR MISSION</p><h3>Connect people with purpose.</h3><p>To connect businesses with suitable people and help individuals access clearly communicated work opportunities, supported by thoughtful coordination from sourcing to everyday workforce administration.</p></article><article><p className="eyebrow">OUR VISION</p><h3>Possibilities that move everyone forward.</h3><p>To build a future where dependable workforce partnerships help businesses progress and people can pursue work with greater confidence, dignity and a clear understanding of their engagement.</p></article></div></div></section>
  <section className="section section-paper"><div className="container"><p className="eyebrow">WHAT GUIDES US</p><h2>Human in our approach.<br />Practical in our work.</h2><div className="about-principles"><article><h3>Clarity</h3><p>Clear role expectations, working arrangements and responsibilities before an engagement begins.</p></article><article><h3>Respect</h3><p>Consideration for every person’s skills, circumstances and contribution, across every kind of work.</p></article><article><h3>Accountability</h3><p>Agreed processes, defined points of contact and coordination that keeps people and operations connected.</p></article></div></div></section>
  <section className="section container"><p className="eyebrow">ONE PARTNER. DIFFERENT WAYS TO WORK.</p><h2>Built around your world.</h2><div className="about-sector-links">{industries.map(industry => <Link href={`/industries/${industry.slug}`} key={industry.slug}><span>{industry.name}</span><span aria-hidden="true">↗</span></Link>)}</div><div className="audience-grid about-audiences"><article className="audience-card"><p className="eyebrow">FOR BUSINESSES</p><h3>Bring your workforce plans to life.</h3><p>Discuss roles, headcount, deployment and the coordination your operation requires. ARMS-managed and client-managed payroll are supported according to signed arrangements.</p><Link href="/hire-workforce" className="text-link">Hire Workforce ↗</Link></article><article className="audience-card"><p className="eyebrow">FOR PEOPLE</p><h3>Take your next career step.</h3><p>Explore the roles we support and see what to check before choosing a job, from shift timings to the terms of a gig assignment.</p><Link href="/career" className="text-link">Explore Career ↗</Link></article></div></section>
  <section className="closing"><div className="container closing-inner"><p className="eyebrow eyebrow-gold">TOGETHER FOR A BETTER TOMORROW</p><h2>Great people.<br />Greater possibilities.</h2><div className="hero-actions"><Link href="/hire-workforce" className="button button-cream">Hire Workforce ↗</Link><Link href="/career" className="button button-cream">Career ↗</Link></div></div></section>
    </>, await getLocale());
}
