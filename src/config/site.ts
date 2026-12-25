// Site sabitleri — TEK KAYNAK. Telefon, adres, koordinat, marka ve yasal unvan
// başka hiçbir dosyada elle yazılmamalı; hepsi buradan okunur.

import type { Metadata } from 'next';

export const ORIGIN = 'https://www.zekeriyakoyfenbilimleri.com';
export const LOCALE = 'tr';

/** Sitede görünen marka adı. */
export const BRAND = 'Zekeriyaköy Nazmi Arıkan Fen Bilimleri';
/** Kısa marka (başlık ekleri, logo alt metni). */
export const BRAND_SHORT = 'Zekeriyaköy Fen Bilimleri';
/** MEB kayıtlı yasal unvan. */
export const LEGAL_NAME = 'Nazmi Arıkan Fen Bilimleri Zekeriyaköy Kursu';
export const ALTERNATE_NAMES = [
  'Zekeriyaköy Fen Bilimleri Dershanesi',
  'Zekeriyaköy Nazmi Arıkan Fen Bilimleri Dershanesi',
  'Nazmi Arıkan Fen Bilimleri Zekeriyaköy',
];

export const PHONE = '+902122015848';
export const PHONE_DISPLAY = '0212 201 58 48';
export const EMAIL = 'zekeriyakoyfenbilimleri@gmail.com';
export const INSTAGRAM = 'https://www.instagram.com/zekeriyakoyfenbilimleri';

export const ADDRESS = {
  street: 'Uskumruköy, Zekeriyaköy Mahallesi, Kilyos Caddesi No: 238/2',
  neighborhood: 'Zekeriyaköy',
  district: 'Sarıyer',
  city: 'İstanbul',
  country: 'TR',
  /** Tek satır gösterim. */
  full: 'Uskumruköy, Zekeriyaköy Mahallesi, Kilyos Caddesi No: 238/2, Sarıyer/İstanbul',
} as const;

/** Google İşletme Profili kaydındaki koordinat (!3d / !4d). */
export const GEO = { lat: 41.2063944, lng: 29.0409003 } as const;

/** Google İşletme Profili CID'si (0x7ef6f28c55514b9d → ondalık). */
export const GOOGLE_CID = '9148766377590475677';

export const MAPS = {
  /** İşletme profili — sameAs ve "Google Haritalar'da aç" için. */
  place: `https://maps.google.com/?cid=${GOOGLE_CID}`,
  /** ABD sitesindeki tam yer linki. */
  placeLong:
    'https://www.google.com/maps/place/Zekeriyak%C3%B6y+Nazmi+Ar%C4%B1kan+Fen+Bilimleri+%C3%96zel/@41.2071501,29.0406753,17.25z/data=!4m6!3m5!1s0x409fe70a9b8f7d9f:0x7ef6f28c55514b9d!8m2!3d41.2063944!4d29.0409003!16s%2Fg%2F11rgrl1261',
  directions: `https://www.google.com/maps/dir/?api=1&destination=${GEO.lat}%2C${GEO.lng}`,
  embed: `https://www.google.com/maps?q=${GEO.lat},${GEO.lng}&hl=tr&z=16&output=embed`,
} as const;

export const PARENT_ORG = {
  name: 'ABD Eğitim Kurumları',
  url: 'https://www.abdegitimkurumlari.com',
  /** Kurumun ABD sitesindeki sayfası. */
  institutionPage: 'https://www.abdegitimkurumlari.com/kurumlarimiz/zekeriyakoy-nazmi-arikan',
} as const;

/** Google Tag Manager kapsayıcısı (tüm ABD kurum sitelerinde ortak). */
export const GTM_ID = 'GTM-KSCWDFL3';

export const ORG_ID = `${ORIGIN}/#organization`;
export const WEBSITE_ID = `${ORIGIN}/#website`;
export const LOGO_URL = `${ORIGIN}/logos/fen-bilimleri-logo.png`;

/** Rehberlik birimi — blog yazılarının yazarı. */
export const AUTHOR_NAME = `${BRAND} Rehberlik Birimi`;

/** Programlar — menü, şema ve iç linkler için. */
export const PROGRAMS = [
  { slug: '7-sinif', name: '7. Sınıf Programı', short: '7. Sınıf', exam: 'LGS' },
  { slug: '8-sinif', name: '8. Sınıf LGS Hazırlık Programı', short: '8. Sınıf & LGS', exam: 'LGS' },
  { slug: '10-sinif', name: '10. Sınıf Programı', short: '10. Sınıf', exam: 'YKS' },
  { slug: '11-sinif', name: '11. Sınıf YKS Hazırlık Programı', short: '11. Sınıf', exam: 'YKS' },
  { slug: '12-sinif', name: '12. Sınıf YKS Hazırlık Programı', short: '12. Sınıf & YKS', exam: 'YKS' },
  { slug: 'mezun', name: 'Mezun YKS Hazırlık Programı', short: 'Mezun & YKS', exam: 'YKS' },
  { slug: 'acik-lise', name: 'Açık Lise Destek Programı', short: 'Açık Lise', exam: 'YKS' },
  { slug: 'deneme-kulubu', name: 'Deneme Kulübü', short: 'Deneme Kulübü', exam: 'LGS ve YKS' },
] as const;

export const programUrl = (slug: string) => `${ORIGIN}/${LOCALE}/services/${slug}`;

/**
 * Open Graph / Twitter kart görseli.
 *
 * ÖNEMLİ: Next.js iç içe metadata'da `openGraph` nesnesini DERİN BİRLEŞTİRMEZ —
 * alt bir `generateMetadata` kendi `openGraph`'ını verdiği anda üst layout'un
 * `images` alanı tamamen düşer. Bu yüzden `openGraph` tanımlayan HER dosya
 * `images: OG_IMAGE` satırını açıkça yazmak zorunda.
 */
export const OG_IMAGE = [{ url: LOGO_URL, alt: BRAND }];
export const TWITTER_IMAGE = [LOGO_URL];

/** Mutlak URL: path "/tr/..." veya "" olabilir. */
export const abs = (path: string) => `${ORIGIN}${path}`;

/**
 * canonical + hreflang (tr, x-default). Site tek dilli; `/en` yok.
 * @param path Locale dahil yol, ör. "/tr/blog". Ana sayfa için "/tr".
 */
export function trAlternates(path: string): NonNullable<Metadata['alternates']> {
  const url = abs(path);
  return {
    canonical: url,
    languages: { tr: url, 'x-default': url },
  };
}

/**
 * Bir sayfa için eksiksiz metadata üretir (başlık mutlak — şablon eklenmez).
 */
export function pageMetadata(opts: {
  path: string;
  title: string;
  description: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const url = abs(opts.path);
  return {
    title: { absolute: opts.title },
    description: opts.description,
    alternates: opts.noindex ? undefined : trAlternates(opts.path),
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: opts.type ?? 'website',
      locale: 'tr_TR',
      siteName: BRAND,
      title: opts.title,
      description: opts.description,
      url,
      images: OG_IMAGE,
      ...(opts.type === 'article'
        ? {
            publishedTime: opts.publishedTime,
            modifiedTime: opts.modifiedTime,
            authors: [AUTHOR_NAME],
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: opts.title,
      description: opts.description,
      images: TWITTER_IMAGE,
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

/** **kalın** ve [metin](/yol) sözdizimini şema için düz metne çevirir. */
export function plainText(s: string): string {
  return s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
}

export function faqJsonLd(faq: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: plainText(f.q),
      acceptedAnswer: { '@type': 'Answer', text: plainText(f.a) },
    })),
  };
}

/** Program sayfası için Course şeması. */
export function courseJsonLd(p: { slug: string; name: string; description: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    '@id': `${programUrl(p.slug)}#course`,
    name: p.name,
    description: p.description,
    url: programUrl(p.slug),
    inLanguage: 'tr',
    provider: { '@id': ORG_ID },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'onsite',
      location: {
        '@type': 'Place',
        name: BRAND,
        address: postalAddress(),
      },
    },
  };
}

export function postalAddress() {
  return {
    '@type': 'PostalAddress',
    streetAddress: ADDRESS.street,
    addressLocality: ADDRESS.district,
    addressRegion: ADDRESS.city,
    addressCountry: ADDRESS.country,
  };
}

/** JSON-LD'yi <script> içine güvenle gömmek için ("</script>" kaçışı). */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
