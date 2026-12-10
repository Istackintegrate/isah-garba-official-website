import { Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Motion from "./components/Motion";

const body = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

import { siteUrl as getSiteUrl } from "@/lib/site";
const siteUrl = getSiteUrl();

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Istack Integrated Solutions Ltd. · Integrated digital solutions for a smarter Nigeria",
  description:
    "Istack Integrated Solutions Ltd., founded by full-stack developer Isah Garba Isah in Katsina, Nigeria, builds websites, web apps, backend systems and data solutions for businesses, schools and organisations.",
  keywords: [
    "Isah Garba Isah",
    "Isah Garba",
    "Istack Integrated Solutions",
    "Katsina",
    "full-stack developer Katsina",
    "web developer Nigeria",
    "hire developer Katsina",
    "Gradepy Technologies",
    "UI/UX designer Nigeria",
    "data validation",
    "KoboCollect",
  ],
  openGraph: {
    title: "Isah Garba Isah · Full-Stack Developer",
    description: "Founder of Istack Integrated Solutions Ltd. Web apps, APIs, databases and data systems, built end to end.",
    images: [{ url: "/isah-garba-og.jpg", width: 1200, height: 1200 }],
    type: "website",
  },
  twitter: { card: "summary_large_image", images: [{ url: "/isah-garba-og.jpg", width: 1200, height: 1200 }] },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export const viewport = { themeColor: "#062a4a" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${mono.variable}`}>
      <body>
        {children}
        <Motion />
      </body>
    </html>
  );
}
