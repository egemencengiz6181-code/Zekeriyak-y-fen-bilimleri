import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { regions } from '@/content/regions';
import { Breadcrumbs, JsonLd, LocationButtons } from '@/components/content/Blocks';
import { ADDRESS, BRAND, abs, breadcrumbJsonLd, pageMetadata } from '@/config/site';

const PATH = '/tr/bolgeler';
const TITLE = 'Hizmet Bölgeleri: Sarıyer ve Eyüpsultan Dershane | Nazmi Arıkan';
const DESCRIPTION =
  "Zekeriyaköy Nazmi Arıkan Fen Bilimleri'nin LGS ve YKS hazırlık hizmeti verdiği bölgeler: Uskumruköy, Kilyos, Bahçeköy, Göktürk, Kemerburgaz ve komşu semtler.";

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

export default function RegionsIndexPage() {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: 'Ana Sayfa', path: '/tr' },
      { name: 'Hizmet Bölgeleri', path: PATH },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `${BRAND} Hizmet Bölgeleri`,
      itemListElement: regions.map((r, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `${r.name} Dershane`,
        url: abs(`${PATH}/${r.slug}`),
      })),
    },
  ];

  return (
    <div className="min-h-screen pt-36 pb-24">
      <JsonLd data={jsonLd} />
      <div className="max-w-6xl mx-auto px-6">
        <Breadcrumbs items={[{ name: 'Ana Sayfa', path: '/tr' }, { name: 'Hizmet Bölgeleri' }]} />
        <header className="mb-12 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-slate-900 dark:text-white mb-5">
            Hizmet Bölgelerimiz
          </h1>
          <p className="text-lg text-foreground/60 leading-relaxed mb-4">
            Kurumumuz {ADDRESS.full} adresinde. Sarıyer&apos;in kuzeyindeki ve komşu Eyüpsultan
            semtlerindeki öğrencilere LGS, YKS, mezun ve açık lise programlarıyla hizmet veriyoruz.
            Bulunduğunuz bölgeyi seçerek ulaşım ve program bilgilerine göz atabilirsiniz.
          </p>
          <LocationButtons />
        </header>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {regions.map((r) => (
            <li key={r.slug}>
              <Link
                href={`${PATH}/${r.slug}`}
                className="group h-full flex flex-col p-6 rounded-[24px] border border-black/10 dark:border-white/10 bg-surface dark:bg-[#12121c] hover:border-primary/40 transition-colors"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-foreground/45 mb-2">{r.district}</span>
                <span className="text-xl font-bold text-slate-900 dark:text-white mb-2">{r.name} Dershane</span>
                <span className="text-sm text-foreground/55 leading-relaxed flex-1">{r.description}</span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Bölge sayfası <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
