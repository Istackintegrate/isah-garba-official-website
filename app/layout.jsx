import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Isah Garba Isah · Istack Integrated Solutions Ltd.",
  description:
    "Official website of Isah Garba Isah: technology and data professional in Katsina, Nigeria. Web development, UI/UX design, data collection and validation, ICT support and research writing.",
  keywords: [
    "Isah Garba Isah",
    "Istack Integrated Solutions",
    "Katsina",
    "web developer Katsina",
    "UI/UX designer Nigeria",
    "data validation",
    "KoboCollect",
  ],
  openGraph: {
    title: "Isah Garba Isah · Istack Integrated Solutions Ltd.",
    description: "Technology & data professional building web interfaces, clean data and digital systems.",
    images: [{ url: "/isah-garba.webp", width: 640, height: 640 }],
    type: "website",
  },
  twitter: { card: "summary_large_image", images: [{ url: "/isah-garba.webp", width: 640, height: 640 }] },
};

export const viewport = { themeColor: "#06080c" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
