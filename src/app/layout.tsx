import type { Metadata, Viewport } from "next";
import { EB_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { SiteTrustWidgets } from "@/components/SiteTrustWidgets";
import { SITE_CONFIG, WHATSAPP_DISPLAY } from "@/lib/site-config";

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-eb-garamond",
  display: "swap",
  preload: true,
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  alternates: {
    canonical: "/",
  },
  title: "Pousada no Perequê-Açu, Ubatuba | Pousada Recanto da Aroeira",
  description:
    "Pousada familiar perto da Praia do Perequê-Açu em Ubatuba - SP. Suítes para 2 e 4 pessoas e apartamento para até 10 hóspedes, com estacionamento privativo, Wi-Fi e nota 5,0 no Google. Reserve direto no WhatsApp sem taxas.",
  keywords: [
    "Pousada no Perequê-Açu Ubatuba",
    "Pousada Recanto da Aroeira",
    "Pousada perto da praia Ubatuba",
    "Hospedagem familiar Perequê-Açu",
    "Apartamento para 10 pessoas Ubatuba",
    "Pousada com estacionamento Ubatuba",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: "Pousada no Perequê-Açu, Ubatuba | Pousada Recanto da Aroeira",
    description:
      "Pousada familiar perto da praia em Ubatuba com limpeza nota 5,0 no Google, estacionamento privativo e reserva direta pelo WhatsApp.",
    images: [
      {
        url: "/og-aroeira.png",
        width: 1200,
        height: 630,
        alt: "Pousada Recanto da Aroeira — Perequê-Açu, Ubatuba - SP",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pousada Recanto da Aroeira — Perequê-Açu, Ubatuba - SP",
    description:
      "Acolhimento familiar, limpeza nota 5,0 no Google e localização prática no Perequê-Açu. Reserve direto pelo WhatsApp.",
    images: ["/og-aroeira.png"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LodgingBusiness",
      name: SITE_CONFIG.brandName,
      description:
        "Pousada familiar no bairro Perequê-Açu em Ubatuba-SP, com suíte casal, suíte para até 4 pessoas e apartamento para até 10 pessoas.",
      url: SITE_CONFIG.siteUrl,
      image: `${SITE_CONFIG.siteUrl}/og-aroeira.png`,
      telephone: `+55 ${WHATSAPP_DISPLAY}`,
      hasMap: SITE_CONFIG.googleMapsUrl,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.streetAddress,
        addressLocality: SITE_CONFIG.city,
        addressRegion: SITE_CONFIG.state,
        postalCode: SITE_CONFIG.postalCode,
        addressCountry: "BR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: SITE_CONFIG.geo.lat,
        longitude: SITE_CONFIG.geo.lng,
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: SITE_CONFIG.googleRating,
        reviewCount: SITE_CONFIG.googleReviewsCount,
        bestRating: 5,
      },
      amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: "Wi-Fi gratuito", value: true },
        { "@type": "LocationFeatureSpecification", name: "Estacionamento privativo", value: true },
      ],
      sameAs: [SITE_CONFIG.instagramUrl, SITE_CONFIG.googleMapsUrl],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Como funciona a reserva direta na Pousada Recanto da Aroeira?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Você fala direto com a equipe da pousada pelo WhatsApp (12) 99159-7060, informa as datas desejadas e o número de hóspedes e recebe o orçamento na hora — sem taxas de plataformas intermediárias.",
          },
        },
        {
          "@type": "Question",
          name: "Onde a pousada fica localizada em Ubatuba?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Rua Praia do Puruba, 342, no bairro Perequê-Açu, Ubatuba - SP (CEP 11695-328), perto da Praia do Perequê-Açu, mercado e lojas do bairro.",
          },
        },
        {
          "@type": "Question",
          name: "Quais acomodações a pousada oferece?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Suíte Casal (para 2 pessoas), Suíte até 4 pessoas e Apartamento espaçoso para grupos ou famílias de até 10 hóspedes, com Wi-Fi gratuito e estacionamento privativo no local.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${ebGaramond.variable} ${jost.variable}`}
    >
      <head>
        <link rel="icon" href="/brand/isologo-aroeira-verde.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        {children}
        <SiteTrustWidgets />
      </body>
    </html>
  );
}
