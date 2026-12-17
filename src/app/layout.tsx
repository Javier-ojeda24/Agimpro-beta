import type { Metadata, Viewport } from "next";
import "../styles/base.css";
import "../styles/header.css";
import "../styles/home.css";
import "../styles/pages.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsFlag from "@/components/JsFlag";
import { SITE_URL, site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AGINPRO | Licencias de música grabada en Guatemala",
    template: "%s | AGINPRO",
  },
  description: site.description,
  applicationName: "AGINPRO",
  openGraph: {
    type: "website",
    locale: "es_GT",
    siteName: "AGINPRO",
    title: "AGINPRO | Licencias de música grabada en Guatemala",
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0e22",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  legalName: site.legalName,
  url: SITE_URL,
  foundingDate: String(site.foundingYear),
  address: {
    "@type": "PostalAddress",
    streetAddress: "21 av. B 00-10, Vista Hermosa 2, Zona 15",
    addressLocality: "Ciudad de Guatemala",
    addressCountry: "GT",
  },
  sameAs: Object.values(site.social),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        {/* Marks that JavaScript runs, so animation start states never hide content without JS. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body>
        <JsFlag />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
