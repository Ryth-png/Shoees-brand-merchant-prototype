import type { Metadata } from 'next';
import './globals.css';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: `${siteConfig.name} - ${siteConfig.tagline}`,
  description: siteConfig.description,
  keywords: [
    'Shoees',
    'Sepatu Lokal',
    'Sneaker Bandung',
    'Indonesian Footwear',
    'Streetwear',
    'Footwear Platform',
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: `${siteConfig.name} - ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: 'https://shoees.co.id',
    siteName: siteConfig.name,
    locale: 'id_ID',
    type: 'website',
  },
  icons: {
    icon: '/logo/color-icon.webp',
    shortcut: '/logo/color-icon.webp',
    apple: '/logo/color-icon.webp',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-surface font-sans text-on-surface antialiased flex flex-col selection:bg-secondary-container selection:text-on-secondary">
        {children}
      </body>
    </html>
  );
}
