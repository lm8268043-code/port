import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bhumika Tewari | Full-Stack & AI Engineer",
  description: "Portfolio of Bhumika Tewari - Full-Stack Developer, AI/ML Engineer, and Cybersecurity enthusiast specializing in Next.js, React, Python, and cloud technologies.",
  keywords: ["Bhumika Tewari", "Full-Stack Developer", "AI Engineer", "Machine Learning", "Cybersecurity", "Next.js", "React", "Data Engineering", "AWS", "TensorFlow", "LangChain"],
  authors: [{ name: "Bhumika Tewari" }],
  creator: "Bhumika Tewari",
  metadataBase: new URL('https://bhumikatewari.vercel.app'),
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://bhumikatewari.vercel.app',
    title: 'Bhumika Tewari | Full-Stack & AI Engineer',
    description: 'Portfolio of Bhumika Tewari - Full-Stack Developer, AI/ML Engineer, and Cybersecurity enthusiast.',
    siteName: 'Bhumika Tewari Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bhumika Tewari | Full-Stack & AI Engineer',
    description: 'Portfolio of Bhumika Tewari - Full-Stack Developer, AI/ML Engineer, and Cybersecurity enthusiast.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} antialiased min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
