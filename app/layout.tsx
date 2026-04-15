import type { Metadata, Viewport } from "next";
import { Manrope, Montserrat, Space_Grotesk } from "next/font/google";
import { SiteAmbient } from "@/components/SiteAmbient";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-heading",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Арсен · SMM: стратегия и заявки",
  description:
    "Я веду SMM от первого лица: стратегия, контент, рост заявок. Москва.",
  openGraph: {
    title: "Арсен · SMM",
    description: "Стратегия, упаковка, контент, результат.",
    locale: "ru_RU",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050608",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${montserrat.variable} ${spaceGrotesk.variable} h-full`}
    >
      <body className="relative min-h-full flex flex-col antialiased">
        <SiteAmbient />
        {children}
      </body>
    </html>
  );
}
