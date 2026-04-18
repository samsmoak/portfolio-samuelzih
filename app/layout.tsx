import type { Metadata } from "next";
import { Syne, Space_Grotesk, Inter, Fira_Code } from "next/font/google";
import "./globals.css";

import { LenisProvider } from "@/components/shared/LenisProvider";
import { CursorProvider } from "@/components/shared/CursorProvider";
import { CustomCursor } from "@/components/shared/CustomCursor";
import { ScrollProgress } from "@/components/shared/ScrollProgress";
import { GrainOverlay } from "@/components/shared/GrainOverlay";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const fira = Fira_Code({
  variable: "--font-fira",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Samuel Zih — Software Engineer",
  description:
    "Samuel Zih builds fast, scalable, and beautifully crafted digital products. Distributed systems, AI/ML, and full-stack engineering.",
  metadataBase: new URL("https://samuelzih.dev"),
  openGraph: {
    title: "Samuel Zih — Software Engineer",
    description:
      "Distributed systems, AI/ML, and full-stack engineering. Selected work and contact.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${spaceGrotesk.variable} ${inter.variable} ${fira.variable} antialiased`}
    >
      <body className="bg-bg text-text flex flex-col overflow-x-clip">
        <CursorProvider>
          <LenisProvider>
            <ScrollProgress />
            <CustomCursor />
            <GrainOverlay />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </LenisProvider>
        </CursorProvider>
      </body>
    </html>
  );
}
