import type { Metadata, Viewport } from "next";
import { Sora, Manrope } from "next/font/google";
import { identity } from "@/lib/portfolio";
import "./globals.css";
import "./galaxy.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sora",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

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
  themeColor: "#07090c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`no-js ${sora.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
