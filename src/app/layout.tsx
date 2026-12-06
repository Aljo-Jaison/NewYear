import type { Metadata, Viewport } from "next";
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
      </body>
    </html>
  );
}
