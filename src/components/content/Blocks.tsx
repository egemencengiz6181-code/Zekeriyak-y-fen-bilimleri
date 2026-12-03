import Link from 'next/link';
import { ArrowRight, ChevronRight, MapPin, Navigation, Phone } from 'lucide-react';
import type { Block, Faq } from '@/content/types';
import { inline } from './RichText';
import OpenFormButton from './OpenFormButton';
import { jsonLdString, MAPS, PHONE, PHONE_DISPLAY, PROGRAMS } from '@/config/site';

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path?: string }[] }) {
  return (
    <nav aria-label="Sayfa konumu" className="text-sm text-foreground/50 mb-8">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-50" aria-hidden />}
            {it.path ? (
              <Link href={it.path} className="hover:text-primary transition-colors">
                {it.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-foreground/80">
                {it.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

const pCls = 'text-[17px] leading-[1.85] text-slate-700 dark:text-white/70 mb-6';

export function CtaBox({
  title,
  text,
  href,
  label,
}: {
  title: string;
  text: string;
  href?: string;
  label?: string;
}) {
  return (
    <aside className="my-12 p-8 md:p-10 rounded-[28px] border border-[#ec2027]/20 bg-[#ec2027]/[0.05] dark:bg-[#ec2027]/[0.08]">
      <p className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">
        {title}
      </p>
      <p className="text-slate-600 dark:text-white/60 leading-relaxed mb-6">{inline(text)}</p>
      <div className="flex flex-wrap gap-3">
        {href ? (
          <Link
            href={href}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#ec2027] hover:bg-[#c8191f] text-white font-semibold text-sm transition-colors"
          >
            {label ?? 'Bize Ulaşın'} <ArrowRight className="w-4 h-4" />
          </Link>
        ) : (
          <OpenFormButton label={label} />
        )}
        <a
          href={`tel:${PHONE}`}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-black/10 dark:border-white/15 text-slate-700 dark:text-white/80 hover:border-primary/50 font-semibold text-sm transition-colors"
        >
          <Phone className="w-4 h-4" /> {PHONE_DISPLAY}
        </a>
      </div>
    </aside>
  );
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'p':
            return (
              <p key={i} className={pCls}>
                {inline(b.text)}
              </p>
            );
          case 'h2':
            return (
              <h2
                key={i}
                className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-12 mb-5 scroll-mt-32"
              >
                {b.text}
              </h2>
            );
          case 'h3':
            return (
              <h3 key={i} className="text-xl font-bold text-slate-900 dark:text-white mt-8 mb-3">
                {b.text}
              </h3>
            );
          case 'ul':
          case 'ol': {
            const Tag = b.type;
            return (
              <Tag
                key={i}
                className={`${b.type === 'ul' ? 'list-disc' : 'list-decimal'} pl-6 space-y-2.5 mb-7 text-[17px] leading-[1.75] text-slate-700 dark:text-white/70 marker:text-primary`}
              >
                {b.items.map((it, j) => (
                  <li key={j}>{inline(it)}</li>
                ))}
              </Tag>
            );
          }
          case 'table':
            return (
              <div key={i} className="my-8 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
                <table className="w-full text-sm text-left">
                  {b.caption && (
                    <caption className="caption-top text-left px-5 pt-4 pb-2 text-xs font-semibold uppercase tracking-wider text-foreground/50">
                      {b.caption}
                    </caption>
                  )}
                  <thead className="bg-black/[0.04] dark:bg-white/[0.05]">
                    <tr>
                      {b.head.map((h, j) => (
                        <th key={j} scope="col" className="px-5 py-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((row, j) => (
                      <tr key={j} className="border-t border-black/5 dark:border-white/5">
                        {row.map((cell, k) => (
                          <td key={k} className="px-5 py-3 text-slate-700 dark:text-white/70 align-top">
                            {inline(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'cta':
            return <CtaBox key={i} {...b} />;
        }
      })}
    </>
  );
}

export function FaqList({ faq, title = 'Sıkça Sorulan Sorular' }: { faq: Faq[]; title?: string }) {
  return (
    <section className="mt-16">
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">{title}</h2>
      <div className="space-y-3">
        {faq.map((f, i) => (
          <details
            key={i}
            className="group rounded-2xl border border-black/10 dark:border-white/10 bg-surface dark:bg-[#12121c] px-6 py-5 open:shadow-sm"
          >
            <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-semibold text-slate-900 dark:text-white">
              <h3 className="text-base">{f.q}</h3>
              <span className="text-primary text-xl leading-none transition-transform group-open:rotate-45" aria-hidden>
                +
              </span>
            </summary>
            <p className="mt-3 text-slate-600 dark:text-white/65 leading-relaxed">{inline(f.a)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Tüm programların linki — bölge ve blog sayfalarının altı için. */
export function ProgramLinks({
  highlight = [],
  title = 'Programlarımız',
}: {
  highlight?: string[];
  title?: string;
}) {
  return (
    <section className="mt-16">
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">{title}</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {PROGRAMS.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/tr/services/${p.slug}`}
              className={`flex items-center justify-between gap-3 px-5 py-4 rounded-2xl border transition-colors ${
                highlight.includes(p.slug)
                  ? 'border-primary/40 bg-primary/[0.06]'
                  : 'border-black/10 dark:border-white/10 hover:border-primary/40'
              }`}
            >
              <span>
                <span className="block font-semibold text-slate-900 dark:text-white">{p.name}</span>
                <span className="block text-xs text-foreground/50 mt-0.5">{p.exam}</span>
              </span>
              <ArrowRight className="w-4 h-4 text-primary shrink-0" />
            </Link>
          </li>
        ))}
        <li>
          <Link
            href="/tr/rehberlik"
            className="flex items-center justify-between gap-3 px-5 py-4 rounded-2xl border border-black/10 dark:border-white/10 hover:border-primary/40 transition-colors"
          >
            <span>
              <span className="block font-semibold text-slate-900 dark:text-white">Rehberlik ve Psikolojik Danışmanlık</span>
              <span className="block text-xs text-foreground/50 mt-0.5">Tüm sınıflar</span>
            </span>
            <ArrowRight className="w-4 h-4 text-primary shrink-0" />
          </Link>
        </li>
      </ul>
    </section>
  );
}

/** Yol tarifi / Google Haritalar / telefon butonları. */
export function LocationButtons({ className = '' }: { className?: string }) {
  const btn =
    'inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-colors';
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a
        href={MAPS.directions}
        target="_blank"
        rel="noopener noreferrer"
        className={`${btn} bg-[#ec2027] hover:bg-[#c8191f] text-white`}
      >
        <Navigation className="w-4 h-4" /> Yol tarifi al
      </a>
      <a
        href={MAPS.place}
        target="_blank"
        rel="noopener noreferrer"
        className={`${btn} border border-black/10 dark:border-white/15 text-slate-700 dark:text-white/80 hover:border-primary/50`}
      >
        <MapPin className="w-4 h-4" /> Google Haritalar&apos;da aç
      </a>
      <a
        href={`tel:${PHONE}`}
        className={`${btn} border border-black/10 dark:border-white/15 text-slate-700 dark:text-white/80 hover:border-primary/50`}
      >
        <Phone className="w-4 h-4" /> {PHONE_DISPLAY}
      </a>
    </div>
  );
}
