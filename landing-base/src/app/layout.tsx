import type { Metadata } from "next";
import { Inter, Bree_Serif } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site.config";
import { Navbar } from "@/components/navbar";
import { RevealScript } from "@/components/reveal-script";

const fontDisplay = Bree_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

const fontBody = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: siteConfig.client.name,
  description: "Tecnologia e inovação digital para negócios que buscam crescimento, escalabilidade e destaque no cenário nacional.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${fontDisplay.variable} ${fontBody.variable} h-full antialiased`}
      style={
        {
          "--color-primary": siteConfig.theme.primaryColor,
          "--color-secondary": siteConfig.theme.secondaryColor,
          "--color-tertiary": siteConfig.theme.tertiaryColor,
        } as React.CSSProperties
      }
    >
      <body className="flex min-h-full flex-col">
        <Navbar />
        <RevealScript />
        {children}
      </body>
    </html>
  );
}
