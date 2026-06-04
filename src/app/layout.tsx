import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono, Inter } from "next/font/google";
import { identity } from "@/lib/data";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const description =
  "Frank Felix Rodriguez — desarrollador fullstack, técnico de hardware (programación de BIOS y reparación de placas) e ingeniero de IA en La Vega, República Dominicana.";

export const metadata: Metadata = {
  metadataBase: new URL("https://frankfelix.dev"),
  title: "Frank Felix Rodriguez — Hardware · Software · IA",
  description,
  keywords: [
    "desarrollador fullstack",
    "técnico de hardware",
    "programación de BIOS",
    "reparación de placas",
    "ingeniería de IA",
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
    title: "Frank Felix Rodriguez — Hardware · Software · IA",
    description,
    siteName: identity.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Frank Felix Rodriguez — Hardware · Software · IA",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
