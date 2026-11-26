import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { withBasePath } from "@/lib/asset-path";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://magerowskiy.github.io/Portfolio",
  ),
  title: "MAGEROVSKIY",
  description:
    "Full Stack Developer & Project Manager. Building mobile and web apps from idea to App Store and Google Play.",
  keywords: ["Full Stack Developer", "Flutter", "SwiftUI", "Node.js", "Firebase", "Figma"],
  openGraph: {
    title: "Oleksandr — Full Stack Developer",
    description: "Mobile and web products — from the first idea to launch.",
    siteName: "Oleksandr — Full Stack Developer",
    type: "website",
    url: "/",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Oleksandr — Full Stack Developer. Mobile and web products, from idea to launch.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oleksandr — Full Stack Developer",
    description: "Mobile and web products — from the first idea to launch.",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="uk"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
      style={
        {
          "--shelter-radiation-art": `url("${withBasePath("/folder-art/radiation.svg")}")`,
        } as CSSProperties & { "--shelter-radiation-art": string }
      }
      suppressHydrationWarning
    >
      <body
        className="antialiased bg-[#07080d] text-[#eef0f5]"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
