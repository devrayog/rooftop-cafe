import type { Metadata } from 'next';
import './globals.css';
import { site, brand, seo, schema, contact, social, gaId } from '@/lib/config';
import Header from '@/components/sections/Header';
import Footer from '@/components/sections/Footer';
import AnnouncementBar from '@/components/sections/AnnouncementBar';
import WhatsAppButton from '@/components/ui/WhatsAppButton';

export const metadata: Metadata = {
  title: { default: seo.pages.home.title || seo.title, template: `%s | ${site.name}` },
  description: seo.pages.home.desc || seo.description,
  keywords: seo.keywords,
  openGraph: {
    title: seo.pages.home.title || seo.title,
    description: seo.pages.home.desc || seo.description,
    url: site.url,
    siteName: site.name,
    images: [{ url: brand.ogImage, width: 1200, height: 630 }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.pages.home.title || seo.title,
    description: seo.pages.home.desc || seo.description,
    images: [brand.ogImage],
  },
  robots: { index: true, follow: true },
  metadataBase: new URL(site.url || 'https://yoursite.com'),
};

const schemaJson = {
  '@context': 'https://schema.org',
  '@type': schema.type,
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: contact.phone,
  email: contact.email,
  address: { '@type': 'PostalAddress', streetAddress: contact.address },
  servesCuisine: schema.cuisine,
  priceRange: schema.priceRange,
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: schema.rating,
    reviewCount: schema.reviewCount,
  },
  sameAs: [social.instagram, social.facebook, social.zomato].filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Lora:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }}
        />
        {gaId && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}');`,
              }}
            />
          </>
        )}
      </head>
      <body>
        <AnnouncementBar />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
