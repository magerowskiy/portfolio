import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Oleksandr — Full Stack Developer",
  description:
    "Full Stack Developer & Project Manager. Building mobile and web apps from idea to App Store and Google Play.",
  keywords: ["Full Stack Developer", "Flutter", "SwiftUI", "Node.js", "Firebase", "Figma"],
  openGraph: {
    title: "Oleksandr — Full Stack Developer",
    description: "Turning ideas into products. Mobile & web development.",
    type: "website",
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
