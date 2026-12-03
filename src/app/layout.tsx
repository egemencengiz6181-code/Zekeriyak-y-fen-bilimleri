import type { Metadata } from 'next';
import { BRAND, BRAND_SHORT, LOGO_URL, ORIGIN } from '@/config/site';

const LOGO = '/logos/fen-bilimleri-logo.png';

// Kök metadata. Sayfalar başlıklarını `title: { absolute }` ile verir; buradaki
// şablon yalnızca başlık tanımlamayan sayfalar için bir yedektir.
// `googleBot` ayrıca verilmez: tek bir `robots` meta etiketi yeterli
// (Googlebot onu okur), ikinci etiket mükerrer ve çelişkiye açık.
export const metadata: Metadata = {
  metadataBase: new URL(ORIGIN),
  title: {
    default: `${BRAND_SHORT} | Zekeriyaköy Dershane, LGS ve YKS Kursu`,
    template: `%s | ${BRAND_SHORT}`,
  },
  description:
    "Zekeriyaköy Nazmi Arıkan Fen Bilimleri: Sarıyer Zekeriyaköy'de 7. sınıftan mezuna LGS ve YKS hazırlık kursu, deneme kulübü ve rehberlik.",
  applicationName: BRAND,
  authors: [{ name: BRAND, url: ORIGIN }],
  creator: BRAND,
  publisher: BRAND,
  category: 'education',
  formatDetection: { telephone: true, address: true, email: true },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  icons: {
    icon: LOGO,
    shortcut: LOGO,
    apple: LOGO,
  },
  openGraph: {
    type: 'website',
    siteName: BRAND,
    locale: 'tr_TR',
    url: ORIGIN,
    images: [{ url: LOGO_URL, alt: BRAND }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [LOGO_URL],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
