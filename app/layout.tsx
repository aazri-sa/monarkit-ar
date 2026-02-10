import type { Metadata } from "next";
import { Cairo, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const notoSansArabic = Noto_Sans_Arabic({
  variable: "--font-montserrat-arabic",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MONARK IT | وكالة تطوير الويب والتطبيقات والذكاء الاصطناعي في مراكش",
  description: "MONARKIT هي وكالة تطوير ويب متخصصة في تطوير الويب والتطبيقات المحمولة مقرها في المغرب. خبرة تزيد عن 14 عامًا في تطوير حلول مخصصة.",
  keywords: ["تطوير ويب", "تطبيقات محمولة", "ذكاء اصطناعي", "مراكش", "المغرب", "تطوير مخصص"],
  authors: [{ name: "MONARK IT" }],
  icons: {
    icon: "/ar/medias/monarkit-favicon.png",
    shortcut: "/ar/medias/monarkit-favicon.png",
    apple: "/ar/medias/monarkit-favicon.png",
  },
  openGraph: {
    title: "MONARK IT | وكالة تطوير الويب والتطبيقات والذكاء الاصطناعي",
    description: "MONARKIT هي وكالة تطوير ويب متخصصة في تطوير الويب والتطبيقات المحمولة مقرها في المغرب",
    url: "https://monarkit.net",
    siteName: "MONARK IT",
    locale: "ar_MA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MONARK IT | وكالة تطوير الويب والتطبيقات",
    description: "MONARKIT - وكالة تطوير ويب متخصصة في المغرب",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="manifest" href="/ar/manifest.json" />
        <meta name="theme-color" content="#0066ff" />
      </head>
      <body
        className={`${cairo.variable} ${notoSansArabic.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
