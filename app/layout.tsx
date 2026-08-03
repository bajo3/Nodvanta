import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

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
  title: "Nodvanta — Conectamos procesos. Creamos ventaja.",
  description:
    "Conectamos procesos y creamos ventaja con CRM, automatizaciones, agentes de IA, herramientas internas y experiencias web.",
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
        width: 1729,
        height: 910,
        alt: "Nodvanta — Conectamos procesos. Creamos ventaja.",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={dmSans.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
