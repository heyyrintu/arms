"use client";

import { useState } from "react";
import Script from "next/script";

type TallyWindow = Window & { Tally?: { loadEmbeds: () => void } };

export default function StaffingEnquiryFrame({ src, title }: { src: string; title: string }) {
  const [widgetFailed, setWidgetFailed] = useState(false);

  return (
    <>
      <iframe
        className="staffing-enquiry-frame"
        data-tally-src={src}
        src={widgetFailed ? src : undefined}
        title={title}
        height={700}
        loading="lazy"
        referrerPolicy="no-referrer"
      />
      <Script
        src="https://tally.so/widgets/embed.js"
        onReady={() => (window as TallyWindow).Tally?.loadEmbeds()}
        onError={() => setWidgetFailed(true)}
      />
    </>
  );
}
