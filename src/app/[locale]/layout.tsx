import type { Metadata } from 'next';
import {getMessages} from 'next-intl/server';
import {
  ALTERNATE_NAMES,
  BRAND,
  EMAIL,
  GEO,
  GTM_ID,
  INSTAGRAM,
  LEGAL_NAME,
  LOGO_URL,
  MAPS,
  ORG_ID,
  ORIGIN,
  PARENT_ORG,
  PHONE,
  PROGRAMS,
  WEBSITE_ID,
  jsonLdString,
  postalAddress,
  programUrl,
} from '@/config/site';
import { regions } from '@/content/regions';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import MobileStickyButton from '@/components/shared/MobileStickyButton';
import Providers from './providers';
import {locales} from '@/config/locales';
import { Inter } from 'next/font/google';
import '../globals.css';

// Inter'in variable sürümü — TEK dosya, tüm ağırlıklar (400–900) içinde.
// `weight: [...]` vermek variable font'u statik kesitlere böler ve tek dosya
// yerine ayrı ayrı dosyalar indirtir; bu yüzden bilerek belirtilmiyor.
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
  adjustFontFallback: true,
  fallback: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
});

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

// Bu layout bilerek `title`/`alternates` VERMEZ: string bir başlık kök
// şablonu ezer, `alternates` ise kendi canonical'ını tanımlamayan her alt
// sayfaya yanlış (/tr) canonical miras bırakırdı.
export const metadata: Metadata = {};

// Kurum bilgisi — tüm sayfalarda tek bir @graph olarak basılır.
const orgJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['EducationalOrganization', 'LocalBusiness'],
      '@id': ORG_ID,
      name: BRAND,
      legalName: LEGAL_NAME,
      alternateName: ALTERNATE_NAMES,
      description:
        "Sarıyer Zekeriyaköy'de 7. sınıftan mezun öğrencilere kadar LGS ve YKS hazırlık programları, deneme kulübü, açık lise desteği ve rehberlik hizmeti veren özel öğretim kursu.",
      url: `${ORIGIN}/tr`,
      logo: { '@type': 'ImageObject', url: LOGO_URL },
      image: LOGO_URL,
      telephone: PHONE,
      email: EMAIL,
      address: postalAddress(),
      geo: { '@type': 'GeoCoordinates', latitude: GEO.lat, longitude: GEO.lng },
      hasMap: MAPS.place,
      areaServed: [
        { '@type': 'Place', name: 'Zekeriyaköy, Sarıyer, İstanbul' },
        ...regions.map((r) => ({ '@type': 'Place', name: `${r.name}, ${r.district}, İstanbul` })),
      ],
      parentOrganization: {
        '@type': 'EducationalOrganization',
        name: PARENT_ORG.name,
        url: PARENT_ORG.url,
      },
      sameAs: [INSTAGRAM, MAPS.place, PARENT_ORG.institutionPage],
      knowsAbout: ['LGS hazırlık', 'YKS hazırlık', 'TYT', 'AYT', 'Mezun YKS', 'Açık lise', 'Eğitim rehberliği'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Programlar',
        itemListElement: PROGRAMS.map((p) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Course', name: p.name, url: programUrl(p.slug) },
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: ORIGIN,
      name: BRAND,
      inLanguage: 'tr',
      publisher: { '@id': ORG_ID },
    },
  ],
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  const messages = await getMessages();

  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <head>
        {/* Google Tag Manager — her sayfada yüklenir */}
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());",
          }}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(orgJsonLd) }}
        />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-primary/30 min-h-screen relative font-sans" suppressHydrationWarning>
        {/* 900x900'lük sabit arka plan logosu kaldırıldı: her sayfada tam
            boyutlu bir PNG dekode ediliyor ve `fixed` olduğu için her scroll'da
            yeniden kompozit ediliyordu. Marka kimliği hero gradient'i ve
            navbar/footer logosuyla zaten korunuyor. */}
        <Providers locale={locale} messages={messages ?? {}}>
            <Navbar />
            <main className="relative z-10 pb-20 md:pb-0">
              {children}
            </main>
            <Footer />
            {/* Mobil sticky buton — her sayfada görünür, layout seviyesinde */}
            <MobileStickyButton />
        </Providers>
      </body>
    </html>
  );
}
