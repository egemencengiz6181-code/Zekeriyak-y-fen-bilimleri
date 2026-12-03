import type { Metadata } from 'next';
import { pageMetadata } from '@/config/site';

export const metadata: Metadata = pageMetadata({
  path: '/tr/about',
  title: 'Hakkımızda | Zekeriyaköy Nazmi Arıkan Fen Bilimleri Dershanesi',
  description:
    "Zekeriyaköy Nazmi Arıkan Fen Bilimleri'ni tanıyın: Sarıyer Zekeriyaköy'de LGS ve YKS hazırlığında deneyimli öğretmenler, bireysel takip ve rehberlik anlayışı.",
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
