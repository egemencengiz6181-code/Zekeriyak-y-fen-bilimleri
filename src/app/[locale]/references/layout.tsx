import type { Metadata } from 'next';
import { pageMetadata } from '@/config/site';

export const metadata: Metadata = pageMetadata({
  path: '/tr/references',
  title: 'Başarılarımız | Zekeriyaköy Fen Bilimleri LGS ve YKS',
  description:
    "Zekeriyaköy Nazmi Arıkan Fen Bilimleri öğrencilerinin LGS ve YKS başarıları, öğrenci ve veli görüşleri. Sarıyer Zekeriyaköy'de hedef okula giden yol.",
});

export default function ReferencesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
