import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anuj Phalswal - Mechanical/Production Engineer | President's Awardee",
  description: "Portfolio of Anuj Phalswal, a results-driven Mechanical/Production Engineer with 3 years of experience in underground mining operations at Hindustan Zinc Ltd (Vedanta Group). President's Awardee - Government of India.",
  keywords: ["Anuj Phalswal", "Mechanical Engineer", "Production Engineer", "Mining Operations", "Hindustan Zinc", "Vedanta Group", "President's Awardee", "Reliability Engineering"],
  authors: [{ name: "Anuj Phalswal" }],
  openGraph: {
    title: "Anuj Phalswal - Mechanical/Production Engineer",
    description: "Results-driven engineer with 3 years of experience in underground mining operations and mechanical systems optimization. Achieved over ₹27 crores annual savings.",
    url: "https://my-portfolio-anuj.netlify.app/",
    siteName: "Anuj Phalswal Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anuj Phalswal - Mechanical/Production Engineer",
    description: "President's Awardee - Government of India. Specialized in shaft hoisting, dewatering pumps, conveyor belts, crushers, and reliability engineering.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
