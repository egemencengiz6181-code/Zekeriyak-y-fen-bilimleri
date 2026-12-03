import type { Metadata } from 'next';
import { pageMetadata } from '@/config/site';

export const metadata: Metadata = pageMetadata({
  path: '/tr/contact',
  title: 'İletişim ve Yol Tarifi | Zekeriyaköy Fen Bilimleri Dershanesi',
  description:
    'Zekeriyaköy Nazmi Arıkan Fen Bilimleri: Kilyos Caddesi No: 238/2 Uskumruköy, Sarıyer. Telefon 0212 201 58 48. Yol tarifi alın, ücretsiz ön görüşme planlayın.',
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
