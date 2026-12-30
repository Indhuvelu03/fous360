import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Focus Hub 360 — Unified Enterprise Software & 3D Digital Suite",
  description:
    "Multidisciplinary business transformation, auditing, capability building, and IT software suite: School Management, Parts Audit System, Focus Forms, 3rdEye, eCommerce & more.",
  keywords: [
    "Focus Hub 360",
    "School Management Software",
    "Parts Audit System",
    "Focus Forms",
    "3rdEye",
    "eCommerce",
    "Enterprise Software",
    "Automotive OEM",
  ],
  icons: {
    icon: "/focus-engineering-logo.png",
    shortcut: "/focus-engineering-logo.png",
    apple: "/focus-engineering-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body className="antialiased selection:bg-sky-200/70 selection:text-slate-900">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
