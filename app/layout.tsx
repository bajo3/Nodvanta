import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import MetaPixel from "@/components/MetaPixel";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.nodvanta.com"
  ),
  title: "Nodvanta — CRM a medida, automatización e IA para tu negocio",
  description:
    "Ordenamos tu operación con CRM a medida, automatizaciones, WhatsApp conectado y agentes de IA. Mirá demos reales y pedí tu propuesta.",
  keywords: [
    "CRM a medida",
    "automatización de procesos",
    "agentes de IA",
    "integración WhatsApp",
    "software a medida Argentina",
    "desarrollo web",
  ],
  alternates: { canonical: "/" },
  verification: {
    other: {
      "facebook-domain-verification": "qgf7xqj72uvjg10pmf0nxpsb2tx5f4",
    },
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    title: "Nodvanta — Conectamos procesos. Creamos ventaja.",
    description: "CRM, automatización e IA conectados a procesos reales.",
    siteName: "Nodvanta",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Nodvanta — CRM a medida, automatización e IA para tu negocio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nodvanta — Conectamos procesos. Creamos ventaja.",
    description: "CRM, automatización e IA conectados a procesos reales.",
    images: ["/og.png"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Nodvanta",
  url: "https://www.nodvanta.com",
  logo: "https://www.nodvanta.com/nodvanta-logo.png",
  image: "https://www.nodvanta.com/og.png",
  description:
    "CRM a medida, automatizaciones, agentes de IA, integraciones con WhatsApp y experiencias web para empresas.",
  email: "nodvanta@gmail.com",
  telephone: "+54 249 462 1182",
  areaServed: "AR",
  address: { "@type": "PostalAddress", addressCountry: "AR" },
  sameAs: ["https://github.com/bajo3"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={dmSans.variable}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {children}
        <MetaPixel />
      </body>
    </html>
  );
}
