import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { getRegion, regions } from '@/content/regions';
import { posts } from '@/content/blog';
import {
  Breadcrumbs,
  CtaBox,
  FaqList,
  JsonLd,
  LocationButtons,
  ProgramLinks,
} from '@/components/content/Blocks';
import { inline } from '@/components/content/RichText';
import {
  ADDRESS,
  BRAND,
  ORG_ID,
  PROGRAMS,
  abs,
  breadcrumbJsonLd,
  faqJsonLd,
  pageMetadata,
  programUrl,
} from '@/config/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return regions.map((r) => ({ slug: r.slug }));
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const r = getRegion(slug);
  if (!r) return {};
  return pageMetadata({ path: `/tr/bolgeler/${r.slug}`, title: r.metaTitle, description: r.description });
}

// Bölge sayfalarında önerilen rehber yazılar (her bölgede aynı 3 yazı değil:
// odak programa göre LGS veya YKS ağırlıklı seçilir).
function guidesFor(focus: string[]) {
  const lgsFirst = focus.some((f) => ['7-sinif', '8-sinif'].includes(f));
  const order = lgsFirst
    ? ['lgs-hazirlik-rehberi', 'lgs-tercih-rehberi', 'sariyer-dershane-secimi', 'sinav-kaygisi-ile-basa-cikma']
    : ['tyt-ayt-calisma-stratejisi', 'mezun-yks-hazirlik', 'sariyer-dershane-secimi', 'ozel-ders-mi-kurs-mu'];
  return order.map((s) => posts.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => !!p);
}

export default async function RegionPage({ params }: Props) {
  const { slug } = await params;
  const r = getRegion(slug);
  if (!r) notFound();

  const path = `/tr/bolgeler/${r.slug}`;
  const neighbors = r.neighbors.map(getRegion).filter((n): n is NonNullable<typeof n> => !!n);
  const guides = guidesFor(r.focusPrograms);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${abs(path)}#service`,
      name: `${r.name} Dershane – LGS ve YKS Hazırlık`,
      serviceType: 'LGS ve YKS sınav hazırlık kursu',
      description: r.description,
      url: abs(path),
      provider: { '@id': ORG_ID },
      areaServed: {
        '@type': 'Place',
        name: `${r.name}, ${r.district}, İstanbul`,
        containedInPlace: { '@type': 'AdministrativeArea', name: `${r.district}, İstanbul` },
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Programlar',
        itemListElement: PROGRAMS.map((p) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Course',
            name: p.name,
            url: programUrl(p.slug),
            provider: { '@id': ORG_ID },
          },
        })),
      },
    },
    faqJsonLd(r.faq),
    breadcrumbJsonLd([
      { name: 'Ana Sayfa', path: '/tr' },
      { name: 'Hizmet Bölgeleri', path: '/tr/bolgeler' },
      { name: `${r.name} Dershane`, path },
    ]),
  ];

  return (
    <div className="min-h-screen pt-36 pb-24">
      <JsonLd data={jsonLd} />
      <div className="max-w-3xl mx-auto px-6">
        <Breadcrumbs
          items={[
            { name: 'Ana Sayfa', path: '/tr' },
            { name: 'Hizmet Bölgeleri', path: '/tr/bolgeler' },
            { name: `${r.name} Dershane` },
          ]}
        />
        <header className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-4">
            {r.name} · {r.district} / İstanbul
          </p>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tighter leading-[1.1] text-slate-900 dark:text-white mb-6">
            {r.h1}
          </h1>
          <LocationButtons />
        </header>

        {r.intro.map((p, i) => (
          <p key={i} className="text-[17px] leading-[1.85] text-slate-700 dark:text-white/70 mb-6">
            {inline(p)}
          </p>
        ))}

        <section className="mt-12">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-5">
            {r.ablative} Kurumumuza Ulaşım
          </h2>
          {r.access.map((p, i) => (
            <p key={i} className="text-[17px] leading-[1.85] text-slate-700 dark:text-white/70 mb-5">
              {inline(p)}
            </p>
          ))}
          <p className="text-sm text-foreground/55">
            Adres: {ADDRESS.full}
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">
            {r.locative} Yaşayan Öğrenciler İçin
          </h2>
          <div className="space-y-4">
            {r.local.map((l, i) => (
              <div key={i} className="p-6 rounded-2xl border border-black/10 dark:border-white/10 bg-surface dark:bg-[#12121c]">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{l.title}</h3>
                <p className="text-slate-600 dark:text-white/65 leading-relaxed">{inline(l.text)}</p>
              </div>
            ))}
          </div>
        </section>

        <CtaBox
          title={`${r.name} için ücretsiz ön görüşme`}
          text={`Öğrencinizin sınıfına ve hedefine uygun programı birlikte belirleyelim. ${BRAND} rehberlik birimi size dönüş yapsın.`}
          label="Ön Görüşme Talep Et"
        />

        <ProgramLinks highlight={r.focusPrograms} title={`${r.locative} Öne Çıkan Programlar`} />

        <FaqList faq={r.faq} title={`${r.name} Hakkında Sık Sorulanlar`} />

        <section className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-5">Rehber Yazılar</h2>
          <ul className="space-y-3">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/tr/blog/${g.slug}`}
                  className="flex items-center justify-between gap-3 px-5 py-4 rounded-2xl border border-black/10 dark:border-white/10 hover:border-primary/40 transition-colors"
                >
                  <span className="font-semibold text-slate-900 dark:text-white">{g.title}</span>
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {neighbors.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-5">Komşu Bölgeler</h2>
            <div className="flex flex-wrap gap-3">
              {neighbors.map((n) => (
                <Link
                  key={n.slug}
                  href={`/tr/bolgeler/${n.slug}`}
                  className="px-5 py-2.5 rounded-full border border-black/10 dark:border-white/10 hover:border-primary/50 text-sm font-semibold text-slate-700 dark:text-white/80 transition-colors"
                >
                  {n.name} Dershane
                </Link>
              ))}
              <Link
                href="/tr/bolgeler"
                className="px-5 py-2.5 rounded-full text-sm font-semibold text-primary"
              >
                Tüm bölgeler →
              </Link>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
