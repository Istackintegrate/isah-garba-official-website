import { Michroma, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Michroma({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Isah Garba Isah · Full-Stack Developer · Istack Integrated Solutions Ltd.",
  description:
    "Hire Isah Garba Isah, full-stack developer and founder of Istack Integrated Solutions Ltd. in Katsina, Nigeria: web apps, websites, backend APIs, databases, UI/UX and data systems.",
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

export const viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
