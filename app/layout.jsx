import { Marcellus, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Istack Integrated Solutions Ltd. · Websites, software and data systems in Northern Nigeria",
  description:
    "Istack Integrated Solutions Ltd., founded by full-stack developer Isah Garba Isah in Katsina, Nigeria, builds websites, web apps, backend systems and data solutions for businesses, schools and organisations.",
  keywords: [
    "Isah Garba Isah",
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
    images: [{ url: "/isah-garba.webp", width: 640, height: 640 }],
    type: "website",
  },
  twitter: { card: "summary_large_image", images: [{ url: "/isah-garba.webp", width: 640, height: 640 }] },
};

export const viewport = { themeColor: "#1c2554" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
