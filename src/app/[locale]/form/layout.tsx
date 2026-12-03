import type { Metadata } from 'next';
import { pageMetadata } from '@/config/site';

// Reklam kampanyası landing sayfası — organik aramada çıkmamalı, ama linkleri
// takip edilebilir (noindex, follow). Site haritasında yok, robots.txt'te
// engellenmiyor (engellenirse Google noindex etiketini göremez).
export const metadata: Metadata = pageMetadata({
  path: '/tr/form',
  title: 'Kayıt ve Bilgi Formu | Zekeriyaköy Nazmi Arıkan Fen Bilimleri',
  description:
    'Zekeriyaköy Nazmi Arıkan Fen Bilimleri kayıt ve bilgi formu. Öğrenciniz için en uygun programı birlikte belirleyelim.',
  noindex: true,
});

export default function FormLayout({ children }: { children: React.ReactNode }) {
  return children;
}
