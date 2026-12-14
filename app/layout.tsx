import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import ChatWidget from "@/components/ChatWidget";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-sora",
});

export const metadata: Metadata = {
  title: "ARC | PIDEIN Industrial Solutions Assistant",
  description: "AI assistant for PIDEIN (Panasonic Industry and Energy India) — your guide to Automotive, HVAC, Infrastructure & ICT, and Factory Automation solutions.",
  keywords: "PIDEIN, Panasonic Industry and Energy India, automotive components, EV, HVAC, infrastructure, ICT, factory automation, industrial solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${sora.variable} font-sans`}>
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
