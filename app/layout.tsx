import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kavunlu Çubuklu Oda Kokusu 100ml | KARAKAR HOME",
  description: "Doğal kavun esansıyla hazırlanan premium çubuklu oda kokusu. 100ml şişede sunulan, uzun süre kalıcı ferah koku. Yaşam alanlarınıza doğal kavun tazeliği katın.",
  keywords: "kavunlu oda kokusu, çubuklu oda kokusu, 100ml oda kokusu, doğal oda kokusu, kavun esanslı koku, ev kokusu, oda parfümü, karakar home",
  authors: [{ name: "KARAKAR HOME" }],
  creator: "KARAKAR HOME",
  publisher: "KARAKAR HOME",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://www.karakarhome.com.tr/kavunlu-oda-kokusu",
    siteName: "Kavunlu Çubuklu Oda Kokusu",
    title: "Kavunlu Çubuklu Oda Kokusu 100ml | KARAKAR HOME",
    description: "Doğal kavun esansıyla hazırlanan premium çubuklu oda kokusu. 100ml şişede sunulan, uzun süre kalıcı ferah koku.",
    images: [
      {
        url: "/images/kavunlu-oda-kokusu-og.jpg",
        width: 1200,
        height: 630,
        alt: "Kavunlu Çubuklu Oda Kokusu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@karakarhome",
    creator: "@karakarhome",
    title: "Kavunlu Çubuklu Oda Kokusu 100ml | KARAKAR HOME",
    description: "Doğal kavun esansıyla hazırlanan premium çubuklu oda kokusu. 100ml şişede sunulan, uzun süre kalıcı ferah koku.",
  },
  alternates: {
    canonical: "https://www.karakarhome.com.tr/kavunlu-oda-kokusu",
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#FFB5A7" />
        <link rel="canonical" href="https://www.karakarhome.com.tr/kavunlu-oda-kokusu" />
      </head>
      <body className="min-h-full flex flex-col">
        <JsonLd />
        <Header />
        <main className="flex-grow pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
