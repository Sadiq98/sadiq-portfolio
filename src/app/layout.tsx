import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { site } from "@/data/portfolio";
import seo from "@/data/seo.json";
import "./globals.css";
import "./theme.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${seo.title}`, template: `%s | ${site.name}` },
  description: site.description,
  keywords: seo.keywords,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: site.url, siteName: `${site.name} ${seo.portfolioSuffix}`, title: `${site.name} | ${site.title}`, description: site.description, locale: seo.locale },
  twitter: { card: "summary_large_image", title: `${site.name} | ${site.title}`, description: site.description },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: seo.themeColor };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name, jobTitle: seo.jobTitle, url: site.url,
  email: site.email,
  telephone: `${site.phoneCountryCode}${site.callPhone}`,
  address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressRegion: seo.region, addressCountry: seo.country },
  worksFor: { "@type": "Organization", name: seo.organization },
  alumniOf: seo.alumni,
  knowsAbout: seo.knowsAbout,
  sameAs: [site.linkedin, site.github],
};
const themeInit = `try{var t=localStorage.getItem("theme");if(!t)t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <noscript><style>{`[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style></noscript>
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
