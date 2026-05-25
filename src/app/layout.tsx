import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Cinzel } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
});

export const metadata: Metadata = {
  title: "Morya Lodging — Sacred Luxury Retreat · Admapur, Kolhapur",
  description: "Morya Lodging near Shri Balumama Mandir, Admapur, Kolhapur — A sacred luxury retreat for pilgrims and travellers. AC Rooms, Non-AC Rooms, Dormitory. Immersive 3D experience.",
  openGraph: {
    title: "Morya Lodging — Sacred Luxury Retreat · Admapur, Kolhapur",
    description: "Near Shri Balumama Mandir, Admapur — AC Rooms, Non-AC Rooms & Dormitory. Book your peaceful stay today.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport = {
  themeColor: "#FFF8E7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/images/logo.webp" type="image/webp" />
        <link rel="icon" type="image/webp" href="/images/logo.webp" />
        <link rel="apple-touch-icon" href="/images/logo.webp" />
      </head>
      <body className={`${cormorant.variable} ${inter.variable} ${cinzel.variable}`}>
        {children}
      </body>
    </html>
  );
}
