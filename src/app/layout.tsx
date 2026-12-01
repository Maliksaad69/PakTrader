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
  title: "PakTrader — Pakistan Export Intelligence",
  icons: { icon: "/favicon.svg" },
  description:
    "Find better markets. Discover relevant buyers. Export with evidence. Explore an illustrative trade research workspace for Pakistani exporters.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${ibmMono.variable}`}>
      <body className="min-h-screen bg-bg text-text antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
