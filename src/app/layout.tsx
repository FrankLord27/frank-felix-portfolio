import type { Metadata, Viewport } from "next";
import { identity } from "@/lib/portfolio";
import "./globals.css";

const description =
  "Frank Felix Rodriguez: desarrollador fullstack en La Vega, República Dominicana. Construyo sistemas completos, de la base de datos a la pantalla, y los conecto con IA.";

export const metadata: Metadata = {
  metadataBase: new URL("https://frank-felix-portfolio.vercel.app"),
  title: "Frank Felix Rodriguez, desarrollador fullstack",
  description,
  keywords: [
    "desarrollador fullstack",
    "inteligencia artificial",
    "soporte IT",
    "Next.js",
    "NestJS",
    "La Vega",
    "República Dominicana",
  ],
  authors: [{ name: identity.name, url: identity.github }],
  creator: identity.name,
  openGraph: {
    type: "website",
    locale: "es_DO",
    title: "Frank Felix Rodriguez, desarrollador fullstack",
    description,
    siteName: identity.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Frank Felix Rodriguez, desarrollador fullstack",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=ranade@400,500,600&f[]=gambarino@400&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
