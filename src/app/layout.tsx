import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Legal Point | Your compass in law",
  description: "Legal Point is your reliable legal partner. We provide expert support to businesses and individuals.",
  openGraph: {
    title: "Legal Point | Your compass in law",
    description: "Legal Point is your reliable legal partner. We provide expert support to businesses and individuals.",
    url: 'https://lextotum.com',
    siteName: 'Legal Point',
    images: [
      {
        url: '/social.webp',
        width: 1200,
        height: 630,
        alt: 'Legal Point - Your reliable legal partner',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Legal Point | Your compass in law",
    description: "Legal Point is your reliable legal partner. We provide expert support to businesses and individuals.",
    images: ['/social.webp'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/apple-touch-icon.png' },
    ],
  },
  manifest: '/site.webmanifest',
};

import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { ModalProvider } from "@/context/ModalContext";
import { ContactModal } from "@/components/ui/ContactModal";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable}`}>
      <body>
        <ModalProvider>
          <SmoothScroll>
            {children}
            <Footer />
            <FloatingWhatsApp />
          </SmoothScroll>
          <ContactModal />
        </ModalProvider>
      </body>
    </html>
  );
}
