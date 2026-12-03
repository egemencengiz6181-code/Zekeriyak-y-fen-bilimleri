import type { Metadata } from 'next';
import { pageMetadata } from '@/config/site';

export const metadata: Metadata = pageMetadata({
  path: '/tr/rehberlik',
  title: 'Rehberlik ve Psikolojik Danışmanlık | Zekeriyaköy Fen Bilimleri',
  description:
    'Zekeriyaköy Nazmi Arıkan Fen Bilimleri rehberlik birimi: LGS ve YKS hedef belirleme, tercih danışmanlığı, sınav kaygısı desteği ve düzenli veli raporları.',
});

export default function RehberlikLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
