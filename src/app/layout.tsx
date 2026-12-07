import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = "https://dontoequi.vercel.app";
const siteName = "DontoEqui | Odontología Equina";
const description =
  "Odontología equina en la Provincia de Córdoba: evaluación, flotado de dientes, extracciones y control preventivo con atención en campo. Pedí tu turno.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Odontología Equina en Córdoba | DontoEqui",
    template: "%s | DontoEqui",
  },
  description,
  applicationName: siteName,
  category: "Veterinaria",
  keywords: [
    "odontología equina Córdoba",
    "odontología equina Provincia de Córdoba",
    "veterinaria equina Córdoba",
    "veterinario de caballos Córdoba",
    "flotado de dientes caballos",
    "extracciones dentales equinas",
    "maloclusiones caballos",
    "control preventivo equino",
    "atención en campo caballos",
    "DontoEqui",
    "Guadalupe Pérez Fernández veterinaria",
  ],
  authors: [{ name: "Guadalupe Pérez Fernández" }],
  creator: "Guadalupe Pérez Fernández",
  publisher: "DontoEqui",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteUrl,
    siteName,
    title: "Odontología Equina en Córdoba | DontoEqui",
    description,
    images: [
      {
        url: "/og-dontoequi.png",
        width: 1200,
        height: 630,
        alt: "DontoEqui, odontología equina en la Provincia de Córdoba",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Odontología Equina en Córdoba | DontoEqui",
    description,
    images: ["/og-dontoequi.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/logo-dontoequi.svg",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "VeterinaryCare",
      "@id": `${siteUrl}/#practice`,
      name: siteName,
      alternateName: "DontoEqui Odontología Equina",
      url: siteUrl,
      description,
      image: `${siteUrl}/og-dontoequi.png`,
      logo: `${siteUrl}/logo-dontoequi.svg`,
      telephone: "+5492622671318",
      priceRange: "$$",
      medicalSpecialty: "Odontología equina",
      address: {
        "@type": "PostalAddress",
        addressRegion: "Córdoba",
        addressCountry: "AR",
      },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Provincia de Córdoba, Argentina",
      },
      founder: {
        "@type": "Person",
        name: "Guadalupe Pérez Fernández",
        jobTitle: "Médica Veterinaria",
        identifier: "M.P. 3026",
        description:
          "Médica veterinaria egresada de la Universidad Nacional de Villa María en 2009. Trabajó como veterinaria en el Ejército Argentino entre 2010 y 2024 y hoy atiende odontología equina a campo en la Provincia de Córdoba.",
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Universidad Nacional de Villa María",
        },
      },
      sameAs: ["https://www.instagram.com/dontoequi"],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+5492622671318",
        contactType: "Consultas y turnos",
        areaServed: "AR",
        availableLanguage: "Spanish",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios de odontología equina",
        itemListElement: [
          "Evaluación odontológica",
          "Flotado de dientes",
          "Extracciones",
          "Maloclusiones",
          "Control preventivo",
        ].map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      inLanguage: "es-AR",
      publisher: { "@id": `${siteUrl}/#practice` },
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: "Odontología Equina en Córdoba | DontoEqui",
      description,
      inLanguage: "es-AR",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#practice` },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
