import Link from 'next/link';
import { Breadcrumbs, JsonLd } from './Blocks';
import { breadcrumbJsonLd } from '@/config/site';

export default function LegalPage({
  title,
  path,
  updated,
  children,
}: {
  title: string;
  path: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen pt-36 pb-24">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Ana Sayfa', path: '/tr' },
          { name: title, path },
        ])}
      />
      <article className="legal max-w-3xl mx-auto px-6">
        <Breadcrumbs items={[{ name: 'Ana Sayfa', path: '/tr' }, { name: title }]} />
        <h1 className="text-3xl md:text-5xl font-bold tracking-tighter text-slate-900 dark:text-white mb-3">{title}</h1>
        <p className="text-sm text-foreground/50 mb-10">Son güncelleme: {updated}</p>
        <div className="space-y-5 text-[16px] leading-[1.8] text-slate-700 dark:text-white/70 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-slate-900 dark:[&_h2]:text-white [&_h2]:mt-10 [&_h2]:mb-3 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-slate-900 dark:[&_h3]:text-white [&_h3]:mt-6 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_table]:w-full [&_table]:text-sm [&_th]:text-left [&_th]:p-3 [&_td]:p-3 [&_td]:align-top [&_tr]:border-b [&_tr]:border-black/10 dark:[&_tr]:border-white/10 [&_a]:text-primary [&_a]:underline">
          {children}
        </div>
        <p className="mt-12 text-sm text-foreground/50">
          İlgili metinler: <Link href="/tr/kvkk-aydinlatma-metni" className="text-primary underline">KVKK Aydınlatma Metni</Link>
          {' · '}
          <Link href="/tr/gizlilik-politikasi" className="text-primary underline">Gizlilik ve Çerez Politikası</Link>
        </p>
      </article>
    </div>
  );
}
