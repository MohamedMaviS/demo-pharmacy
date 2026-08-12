import type { Metadata, Viewport } from 'next';
import { Poppins, IBM_Plex_Sans_Arabic } from 'next/font/google';
import { Toaster } from 'sonner';
import './globals.css';
import { SITE } from '@/lib/data';

import Header from '@/components/Header';
import AnnouncementBar from '@/components/AnnouncementBar';
import Footer from '@/components/Footer';
import SkipLink from '@/components/SkipLink';
import MobileBottomNav from '@/components/MobileBottomNav';
import CartDrawer from '@/components/CartDrawer';
import WhatsAppFab from '@/components/WhatsAppFab';
import BackToTop from '@/components/BackToTop';
import NotificationToasts from '@/components/NotificationToasts';
import NewsletterPopup from '@/components/NewsletterPopup';
import TopProgress from '@/components/TopProgress';
import { Analytics } from '@vercel/analytics/react';
import { CartProvider } from '@/context/CartContext';

// Arabic-first pairing: IBM Plex Sans Arabic (body/Arabic) + Poppins
// (display + Latin/numerals inside Arabic copy).
const bodyFont = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const displayFont = Poppins({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'صيدلية ديمو | Demo Pharmacy',
    template: '%s',
  },
  description:
    'صيدلية ديمو: متجر إلكتروني للأدوية ومستحضرات التجميل والعناية. نسخة ديمو للعرض فقط.',
  applicationName: 'صيدلية ديمو',
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icon.svg', apple: '/icon.svg' },
  openGraph: {
    type: 'website',
    siteName: 'صيدلية ديمو',
    locale: 'ar_EG',
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#C4301C',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body className="min-h-screen bg-page font-sans text-ink antialiased">
        <TopProgress />
        <CartProvider>
          <SkipLink />
          <AnnouncementBar />
          <Header />
          <main id="main" className="min-h-[60vh]">
            {children}
          </main>
          <Footer />
          <MobileBottomNav />
          <CartDrawer />
          <WhatsAppFab />
          <BackToTop />
          <NotificationToasts />
          <NewsletterPopup />
          <Analytics />
          <Toaster
            position="bottom-center"
            dir="rtl"
            richColors
            toastOptions={{
              style: { fontFamily: 'var(--font-body)' },
            }}
          />
        </CartProvider>
      </body>
    </html>
  );
}
