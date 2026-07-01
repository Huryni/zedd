import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site.config";
import { Navbar } from "@/components/navbar";
import { RevealScript } from "@/components/reveal-script";

const fontDisplay = Sora({
  variable: "--font-display",
  subsets: ["latin"],
});

const fontBody = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: siteConfig.client.name,
  description: "Do design à entrega — landing pages, sistemas e identidade visual para sua marca dominar o digital.",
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
