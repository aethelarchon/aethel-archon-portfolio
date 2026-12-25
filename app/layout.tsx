import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { site } from "@/components/site";
import Nav from "@/components/Nav";
import "./globals.css";
const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const url = raw && (/^https?:\/\//.test(raw) ? raw : `https://${raw}`);
const title = `${site.name} | ${site.role}`;
const description = "Aethel Archon builds modern full-stack applications, AI-powered products and SaaS platforms for founders and businesses. Explore the work and start a conversation.";
export const metadata: Metadata = {
  title, description,
  ...(url && { metadataBase: new URL(url), alternates: { canonical: "/" } }),
  openGraph: { title, description, type: "website", siteName: site.name },
  twitter: { card: "summary_large_image", title, description },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}><body className="font-sans antialiased">
    <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a><Nav />{children}
    <footer className="wrap border-t border-line py-10 text-mute"><p className="text-white">{site.name}</p><p>{site.role}</p></footer>
  </body></html>);
}
