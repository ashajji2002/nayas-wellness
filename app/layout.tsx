import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Naya's Wellness | Longevity · Biohacking · Emotional healing · Moroccan wellness",
  description:
    "Naya's Wellness helps successful professionals reclaim vitality, emotional freedom, and peak performance through Functional Diagnostic Nutrition, biohacking, heart-brain coherence, and luxury Morocco wellness retreats.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  keywords: [
    "longevity coaching",
    "functional diagnostic nutrition",
    "biohacking",
    "wellness retreats Morocco",
    "executive wellness",
    "heart-brain coherence",
    "premium wellness",
    "emotional healing",
    "Moroccan wellness",
  ],
  openGraph: {
    title: "Naya's Wellness | Longevity · Biohacking · Emotional healing · Moroccan wellness",
    description:
      "Reclaim vitality, emotional freedom, and peak performance through science-informed wellness and immersive Moroccan retreats.",
    type: "website",
    locale: "en_US",
    url: "https://nayas-wellness.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "Naya's Wellness | Longevity · Biohacking · Emotional healing · Moroccan wellness",
    description:
      "Reclaim vitality, emotional freedom, and peak performance through science-informed wellness and immersive Moroccan retreats.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
