import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'RayDesign Technologies - Premium Web Development & Design',
  description: 'Professional web development, UI/UX design, and digital solutions. Transform your business with cutting-edge technology and stunning design.',
  keywords: 'web development, UI/UX design, React, Next.js, digital solutions, responsive design',
  authors: [{ name: 'RayDesign Technologies' }],
  creator: 'RayDesign Technologies',
  publisher: 'RayDesign Technologies',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://raydesign.tech'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'RayDesign Technologies - Premium Web Development & Design',
    description: 'Professional web development, UI/UX design, and digital solutions. Transform your business with cutting-edge technology and stunning design.',
    url: 'https://raydesign.tech',
    siteName: 'RayDesign Technologies',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'RayDesign Technologies - Premium Web Development & Design',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RayDesign Technologies - Premium Web Development & Design',
    description: 'Professional web development, UI/UX design, and digital solutions. Transform your business with cutting-edge technology and stunning design.',
    images: ['/og-image.jpg'],
    creator: '@raydesigntech',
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
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navigation />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
