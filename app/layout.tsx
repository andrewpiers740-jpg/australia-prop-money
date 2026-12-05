import type { Metadata } from 'next';
import './globals.css';
import { SITE } from '@/src/config/site';
import { CartProvider } from '@/src/context/CartContext';
import { AdminAuthProvider } from '@/src/components/admin/AdminPasscodeContext';
import { AnnouncementBar } from '@/src/components/AnnouncementBar';
import { Nav } from '@/src/components/Nav';
import { Footer } from '@/src/components/Footer';
import { CartDrawer } from '@/src/components/CartDrawer';
import { CheckoutModal } from '@/src/components/CheckoutModal';
import { AgeGateModal } from '@/src/components/AgeGateModal';
import { ChatHub } from '@/src/components/ChatHub';
import { JsonLd } from '@/src/components/JsonLd';

export const metadata: Metadata = {
  title: {
    default: 'Australia Prop Money | Realistic Film & Stage Prop Banknotes',
    template: '%s | Australia Prop Money',
  },
  description: SITE.description,
  keywords: [
    'Australia Prop Money',
    'prop banknotes Australia',
    'cinematic prop money',
    'film prop currency AUD',
    'RBA compliant prop money',
    'fake money for movies Melbourne Sydney',
    'PROP SHOP PTY LTD',
    'heist film money props',
  ],
  metadataBase: new URL(`https://${SITE.domain}`),
  openGraph: {
    title: `${SITE.name} | Official Australian Film & TV Prop Currency`,
    description: SITE.description,
    type: 'website',
    locale: 'en_AU',
    siteName: SITE.name,
    url: `https://${SITE.domain}/`,
    images: [
      {
        url: '/images/hero_prop_money_stacks_1795796967549.jpg',
        width: 1200,
        height: 630,
        alt: `${SITE.name} - RBA Compliant Cinematic Banknotes`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Australia Prop Money | Realistic Film & Stage Prop Banknotes',
    description: SITE.description,
    images: ['/images/hero_prop_money_stacks_1795796967549.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://australiapropmoney.com.au/#organization',
        name: 'Australia Prop Money',
        legalName: 'PROP SHOP PTY LTD',
        url: 'https://australiapropmoney.com.au/',
        logo: 'https://australiapropmoney.com.au/images/Australia_Prop_Money_Logo_7e0a6084.jfif',
        email: SITE.contact.email,
        telephone: SITE.contact.phoneDisplay,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Geelong North',
          addressLocality: 'Geelong North',
          addressRegion: 'VIC',
          postalCode: '3215',
          addressCountry: 'AU',
        },
        areaServed: 'AU',
      },
      {
        '@type': 'WebSite',
        '@id': 'https://australiapropmoney.com.au/#website',
        url: 'https://australiapropmoney.com.au/',
        name: 'Australia Prop Money',
        publisher: {
          '@id': 'https://australiapropmoney.com.au/#organization',
        },
      },
    ],
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <JsonLd data={organizationSchema} />
      </head>
      <body className="bg-slate-950 text-slate-100 min-h-screen flex flex-col font-sans antialiased selection:bg-blue-600 selection:text-white" suppressHydrationWarning>
        <AdminAuthProvider>
          <CartProvider>
            <AnnouncementBar />
            <Nav />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
            <CartDrawer />
            <CheckoutModal />
            <AgeGateModal />
            <ChatHub />
          </CartProvider>
        </AdminAuthProvider>
      </body>
    </html>
  );
}
