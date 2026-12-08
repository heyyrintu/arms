import Link from "next/link";
import { getTallyEnquiry } from "@/lib/tally-enquiry";
import { translate, type Locale } from "@/lib/i18n";
import StaffingEnquiryFrame from "./StaffingEnquiryFrame";

type Enquiry = NonNullable<ReturnType<typeof getTallyEnquiry>>;

export default function StaffingEnquiry({ enquiry, locale }: { enquiry: Enquiry; locale: Locale }) {
  return (
    <section className="section container staffing-enquiry" id="staffing-enquiry" aria-labelledby="staffing-enquiry-title">
      <div className="staffing-enquiry-panel">
        <h2 id="staffing-enquiry-title">{translate("Staffing enquiry", locale)}</h2>
        <p>{translate("Tell us about your staffing needs. Our team will get in touch to discuss how we can help.", locale)}</p>
        <StaffingEnquiryFrame src={enquiry.embedUrl} title={translate("ARMS staffing enquiry form", locale)} />
        <div className="staffing-enquiry-links">
          <Link href="/privacy#staffing-enquiries" className="text-link">{translate("Read our privacy notice", locale)}</Link>
          <a className="text-link" href={enquiry.formUrl}>{translate("Open form in a separate page ↗", locale)}</a>
        </div>
      </div>
    </section>
  );
}
