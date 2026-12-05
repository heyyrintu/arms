import type {Metadata} from "next";
import type {ReactNode} from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {isDemo} from "@/content/site";
import {isPublicCompanySite,siteOrigin,siteTitle,siteDescription} from "@/lib/metadata";
import LocaleProvider from '@/components/LocaleProvider';
import {getLocale} from '@/lib/server/locale';
import {localizeTree,translate} from '@/lib/i18n';
import "./globals.css";
import "./editorial.css";
export async function generateMetadata():Promise<Metadata> {
  const locale=await getLocale();
  return {metadataBase:new URL(siteOrigin),title:{default:`${siteTitle} — ${translate('Great people.',locale)} ${translate('Greater possibilities.',locale)}`,template:`%s | ${siteTitle}`},description:translate(siteDescription,locale),robots:isPublicCompanySite()?undefined:{index:false,follow:false}};
}
export default async function RootLayout({children}:{children:ReactNode}) {
  const locale=await getLocale();
  const demoPreview=isDemo&&process.env.JOBS_ENABLED!=='true';
  return <html lang={locale} data-scroll-behavior="smooth"><head>
    <link rel="preload" href="/fonts/Montserrat-Regular.subset.woff" as="font" type="font/woff" crossOrigin="anonymous"/>
    <link rel="preload" href="/fonts/Montserrat-Bold.subset.woff" as="font" type="font/woff" crossOrigin="anonymous"/>
    {locale==='hi'&&<link rel="preload" href="/fonts/NotoSansDevanagari.ttf" as="font" type="font/ttf" crossOrigin="anonymous"/>}
  </head><body><LocaleProvider locale={locale}>
    {localizeTree(<><a className="skip-link" href="#main-content">Skip to content</a>{!isPublicCompanySite()&&<div className="preview-banner">{demoPreview?"Local website preview · fictional example jobs · submissions are disabled":"Website preview · submissions are unavailable"}</div>}</>,locale)}
    {process.env.ARMS_PRIVATE_STAGING==='true'&&<div className="preview-banner">PRIVATE SYNTHETIC STAGING · no real applications · <a href="/admin/staging">Workflow tests</a> · <a href="/staging/mailbox">Captured test mailbox</a></div>}<Header/><main id="main-content" tabIndex={-1}>{children}</main><Footer/>
  </LocaleProvider></body></html>;
}
