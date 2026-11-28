import type { Metadata } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { AppProvider } from "@/context/AppContext";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pakistan Export Copilot — Trade Intelligence Platform",
  description:
    "Find better markets. Discover relevant buyers. Export with evidence. AI-powered trade intelligence for Pakistani exporters and manufacturers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${ibmMono.variable}`}>
      <body className="min-h-screen bg-[#F5F7FA] text-[#1F2937] antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
