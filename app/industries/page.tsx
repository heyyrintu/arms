import {localizeTree} from '@/lib/i18n';
import {getLocale,localizedMetadata} from '@/lib/server/locale';
import Link from "next/link";
import WorkplaceImage from "@/components/WorkplaceImage";
import { industries } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
export async function generateMetadata() {
    return localizedMetadata(pageMetadata("Industries We Serve", "Staffing services and typical roles in warehousing, transport, hospitality and gig work.", "/industries"));
}
export default async function Industries() {
    return localizeTree(
        <>
            <section className="page-hero container">
                <p className="eyebrow">INDUSTRIES WE SERVE</p>
                <h1>Every industry moves differently.<br /><span>People move them all.</span></h1>
                <p className="lead">Explore the people and roles behind warehouse shifts, delivery routes, hospitality service and short-term assignments.</p>
            </section>
            <section className="section section-paper">
                <div className="container industry-grid">
                    {industries.map(industry => (
                        <article className="industry-card" key={industry.slug}>
                            <WorkplaceImage category={industry.photoCategory} sizes="(max-width: 650px) 90vw, (max-width: 1060px) 44vw, (max-width: 1440px) 22vw, 310px" />
                            <div className="industry-card-text">
                                <h2>{industry.name}</h2>
                                <p>{industry.summary}</p>
                                <Link className="text-link" href={`/industries/${industry.slug}`}>Explore industry ↗</Link>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </>,
        await getLocale(),
    );
}
