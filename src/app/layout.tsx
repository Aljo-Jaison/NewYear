import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import {
  Cormorant_Garamond,
  DM_Sans,
  Kalam,
  Caveat,
  Montserrat,
  Sedgwick_Ave,
} from "next/font/google";
import "./globals.css";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-script",
});

const kalam = Kalam({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-hand",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["800", "900"],
  variable: "--font-display",
});

const sedgwickAve = Sedgwick_Ave({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-greeting",
});

const FAVICON_URL =
  "https://res.cloudinary.com/dtr7fawdq/image/upload/v1796576416/Watercolor_Envelope_with_Golden_Heart_Seal_wujezo.png";

const rawClarityId =
  process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID?.trim() || "zqc8n0kdfm";
const CLARITY_PROJECT_ID = /^[a-zA-Z0-9_-]+$/.test(rawClarityId)
  ? rawClarityId
  : "";

export const metadata: Metadata = {
  title: "Because of You — A Little Keepsake",
  description: "A little something made just for you.",
  icons: {
    icon: FAVICON_URL,
    shortcut: FAVICON_URL,
    apple: FAVICON_URL,
  },
  openGraph: {
    title: "Because of You",
    description: "I made a little something for you.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FDEAB8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${caveat.variable} ${kalam.variable} ${cormorant.variable} ${dmSans.variable} ${montserrat.variable} ${sedgwickAve.variable} scroll-smooth`}
    >
      <body className="min-h-dvh bg-[#FDEAB8] text-[#4C341A] antialiased selection:bg-[#F2D477]/50 selection:text-[#4C341A]">
        {children}
        <Analytics />
        {CLARITY_PROJECT_ID ? (
          <Script id="microsoft-clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(CLARITY_PROJECT_ID)});`}
          </Script>
        ) : null}
      </body>
    </html>
  );
}
