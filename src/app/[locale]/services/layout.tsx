import type { Metadata } from 'next';
import { pageMetadata } from '@/config/site';

export const metadata: Metadata = pageMetadata({
  path: '/tr/services',
  title: 'LGS ve YKS Hazırlık Programları | Zekeriyaköy Fen Bilimleri',
  description:
    'Zekeriyaköy Nazmi Arıkan Fen Bilimleri programları: 7. ve 8. sınıf LGS, 10-12. sınıf YKS, mezun, açık lise ve deneme kulübü. Haftalık ders saatleri ve yayınlar.',
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
