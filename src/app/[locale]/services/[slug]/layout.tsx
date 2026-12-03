import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/content/Blocks';
import { PROGRAMS, breadcrumbJsonLd, courseJsonLd, pageMetadata } from '@/config/site';

// Program başına arama odaklı başlık ve açıklama (açıklamalar 150-160 karakter).
const SEO: Record<string, { title: string; description: string }> = {
  '7-sinif': {
    title: '7. Sınıf Kursu Zekeriyaköy | LGS Temeli – Nazmi Arıkan',
    description:
      "Zekeriyaköy'de 7. sınıf kursu: haftada 12 ders saati, ÖZDEBİR yayınları, konu testleri ve veli raporlarıyla 8. sınıf ve LGS'ye sağlam temel. Ön kayıt açık.",
  },
  '8-sinif': {
    title: '8. Sınıf LGS Kursu Zekeriyaköy | Nazmi Arıkan Fen Bilimleri',
    description:
      "Zekeriyaköy'de 8. sınıf LGS kursu: haftada 14 ders saati, Apotemi yayınları, haftalık LGS denemesi, net analizi ve sınav kaygısı desteğiyle hedef liseye.",
  },
  '10-sinif': {
    title: '10. Sınıf Kursu Zekeriyaköy | TYT Temeli – Nazmi Arıkan',
    description:
      "Zekeriyaköy'de 10. sınıf kursu: haftada 10 ders saati, 3D yayınları, alan dersleri, TYT temeli ve alan seçimi rehberliğiyle YKS'ye erken ve planlı başlangıç.",
  },
  '11-sinif': {
    title: '11. Sınıf YKS Kursu Zekeriyaköy | Nazmi Arıkan Fen Bilimleri',
    description:
      "Zekeriyaköy'de 11. sınıf YKS kursu: haftada 14 ders saati, Mozaik yayınları, TYT ve AYT konuları, aylık deneme ve performans raporlarıyla güçlü hazırlık.",
  },
  '12-sinif': {
    title: '12. Sınıf YKS Kursu Zekeriyaköy | Nazmi Arıkan Fen Bilimleri',
    description:
      "Zekeriyaköy'de 12. sınıf YKS kursu: haftada 18 ders saati, haftada 2 tam deneme, detaylı net analizi ve tercih rehberliğiyle hedef üniversiteye son sprint.",
  },
  mezun: {
    title: 'Mezun YKS Kursu Zekeriyaköy | Nazmi Arıkan Fen Bilimleri',
    description:
      "Zekeriyaköy'de mezun YKS kursu: önceki sınav sonucunun analizi, kişiye özel çalışma planı, birebir ders imkânı ve esnek programla yeniden hazırlık.",
  },
  'acik-lise': {
    title: 'Açık Lise Kursu ve YKS Desteği Zekeriyaköy | Nazmi Arıkan',
    description:
      "Zekeriyaköy'de açık lise kursu: açık lise dönem sınavlarına destek ve YKS hazırlığı bir arada, esnek ders programı ve danışman öğretmen takibi ile.",
  },
  'deneme-kulubu': {
    title: 'LGS ve YKS Deneme Kulübü Zekeriyaköy | Nazmi Arıkan',
    description:
      "Zekeriyaköy'de LGS ve YKS deneme kulübü: haftalık tam deneme, konu bazlı net analizi ve grup değerlendirmesiyle sınav alışkanlığı. Tüm sınıflara açık.",
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return PROGRAMS.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const seo = SEO[slug];
  if (!seo) return {};
  return pageMetadata({ path: `/tr/services/${slug}`, ...seo });
}

export default async function ServiceSlugLayout({
  children,
  params,
}: Props & { children: React.ReactNode }) {
  const { slug } = await params;
  const program = PROGRAMS.find((p) => p.slug === slug);
  if (!program) notFound();
  const path = `/tr/services/${slug}`;

  return (
    <>
      <JsonLd
        data={[
          courseJsonLd({ slug, name: program.name, description: SEO[slug].description }),
          breadcrumbJsonLd([
            { name: 'Ana Sayfa', path: '/tr' },
            { name: 'Programlar', path: '/tr/services' },
            { name: program.name, path },
          ]),
        ]}
      />
      {children}
    </>
  );
}
