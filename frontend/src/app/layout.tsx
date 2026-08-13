import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TechVest AI — Autonomous Financial Advisor for Software Engineers",
  description:
    "Multi-agent agentic financial intelligence engine for Indian tech workers. Optimize RSUs, ESPPs, tax slabs, emergency buffers, and SIP growth.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${firaCode.variable} h-full dark antialiased`}
    >
      <body className="h-full bg-[#0A0A0A] text-white font-sans">
        {children}
      </body>
    </html>
  );
}
