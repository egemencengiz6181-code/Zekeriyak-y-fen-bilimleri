import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { posts, readingMinutes } from '@/content/blog';
import { Breadcrumbs, JsonLd } from '@/components/content/Blocks';
import { BRAND, ORG_ID, abs, breadcrumbJsonLd, pageMetadata } from '@/config/site';

const PATH = '/tr/blog';
const TITLE = 'LGS ve YKS Rehber Yazıları | Zekeriyaköy Fen Bilimleri Blog';
const DESCRIPTION =
  'LGS hazırlık, puan hesaplama, tercih, TYT-AYT, mezun YKS ve sınav kaygısı üzerine Zekeriyaköy Nazmi Arıkan Fen Bilimleri rehberlik biriminin yazıları.';

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

const fmt = (d: string) =>
  new Date(d).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });

export default function BlogIndexPage() {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: 'Ana Sayfa', path: '/tr' },
      { name: 'Blog', path: PATH },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      '@id': `${abs(PATH)}#blog`,
      name: `${BRAND} Blog`,
      url: abs(PATH),
      inLanguage: 'tr',
      publisher: { '@id': ORG_ID },
      blogPost: posts.map((p) => ({
        '@type': 'BlogPosting',
        headline: p.title,
        url: abs(`${PATH}/${p.slug}`),
        datePublished: p.datePublished,
        dateModified: p.dateModified,
      })),
    },
  ];

  return (
    <div className="min-h-screen pt-36 pb-24">
      <JsonLd data={jsonLd} />
      <div className="max-w-6xl mx-auto px-6">
        <Breadcrumbs items={[{ name: 'Ana Sayfa', path: '/tr' }, { name: 'Blog' }]} />
        <header className="mb-14 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-slate-900 dark:text-white mb-5">
            LGS ve YKS Rehber Yazıları
          </h1>
          <p className="text-lg text-foreground/60 leading-relaxed">
            Sınav sistemi, çalışma planı, tercih ve motivasyon üzerine; öğrenciler ve veliler için
            rehberlik birimimizin hazırladığı uygulanabilir yazılar.
          </p>
        </header>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((p) => (
            <li key={p.slug}>
              <article className="h-full flex flex-col p-7 rounded-[28px] border border-black/10 dark:border-white/10 bg-surface dark:bg-[#12121c] hover:border-primary/40 transition-colors">
                <div className="flex items-center gap-3 text-xs text-foreground/50 mb-4">
                  <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary font-semibold">{p.category}</span>
                  <time dateTime={p.datePublished}>{fmt(p.datePublished)}</time>
                  <span>· {readingMinutes(p)} dk okuma</span>
                </div>
                <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">
                  <Link href={`${PATH}/${p.slug}`} className="hover:text-primary transition-colors">
                    {p.title}
                  </Link>
                </h2>
                <p className="text-foreground/60 leading-relaxed mb-6 flex-1">{p.excerpt}</p>
                <Link
                  href={`${PATH}/${p.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
                  aria-label={`${p.title} yazısını oku`}
                >
                  Yazıyı oku <ArrowRight className="w-4 h-4" />
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
