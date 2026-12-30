import type { Metadata } from "next";
import { Alegreya, IM_Fell_English_SC, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { branches } from "@/content/branches";
import { site } from "@/content/site";

const fell = IM_Fell_English_SC({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const alegreya = Alegreya({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const tiro = Tiro_Devanagari_Hindi({ subsets: ["devanagari"], weight: "400", variable: "--font-devanagari", display: "swap" });
export const metadata: Metadata = { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"), title: { default: site.name, template: `%s · ${site.name}` }, description: site.description, icons: { icon: "/favicon.svg" }, openGraph: { title: site.name, description: site.description, type: "website" }, twitter: { card: "summary_large_image" } };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = { "@context": "https://schema.org", "@type": "LocalBusiness", name: site.name, legalName: site.legalName, description: site.description, address: { "@type": "PostalAddress", addressLocality: "Gaya Ji", addressRegion: "Bihar", addressCountry: "IN" }, telephone: site.mainPhones, department: branches.map(branch => ({ "@type": "Store", name: `${site.name} - ${branch.name}`, address: { "@type": "PostalAddress", streetAddress: branch.address, addressLocality: "Gaya Ji", addressRegion: "Bihar", addressCountry: "IN" }, ...(branch.phone ? { telephone: branch.phone } : {}), ...(branch.hours ? { openingHours: branch.hours } : {}) })) };
  return <html lang="en" className={`${fell.variable} ${alegreya.variable} ${tiro.variable}`}><body><Header /><main className="heritage-canvas">{children}</main><Footer /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /></body></html>;
}
