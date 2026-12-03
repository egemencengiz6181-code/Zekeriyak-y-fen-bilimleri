import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { getPost, posts, readingMinutes } from '@/content/blog';
import { Blocks, Breadcrumbs, FaqList, JsonLd } from '@/components/content/Blocks';
import {
  AUTHOR_NAME,
  LOGO_URL,
  ORG_ID,
  PROGRAMS,
  WEBSITE_ID,
  abs,
  breadcrumbJsonLd,
  faqJsonLd,
  pageMetadata,
} from '@/config/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    path: `/tr/blog/${post.slug}`,
    title: post.metaTitle,
    description: post.description,
    type: 'article',
    publishedTime: post.datePublished,
    modifiedTime: post.dateModified,
  });
}

const fmt = (d: string) =>
  new Date(d).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const path = `/tr/blog/${post.slug}`;
  const url = abs(path);
  const related = post.relatedPosts.map(getPost).filter((p): p is NonNullable<typeof p> => !!p);
  const programs = PROGRAMS.filter((p) => (post.relatedPrograms as string[]).includes(p.slug));

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: post.title,
      description: post.description,
      keywords: post.keyword,
      articleSection: post.category,
      inLanguage: 'tr',
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      url,
      image: LOGO_URL,
      isPartOf: { '@id': WEBSITE_ID },
      author: { '@type': 'Organization', name: AUTHOR_NAME, parentOrganization: { '@id': ORG_ID } },
      publisher: { '@id': ORG_ID },
    },
    faqJsonLd(post.faq),
    breadcrumbJsonLd([
      { name: 'Ana Sayfa', path: '/tr' },
      { name: 'Blog', path: '/tr/blog' },
      { name: post.title, path },
    ]),
  ];

  return (
    <div className="min-h-screen pt-36 pb-24">
      <JsonLd data={jsonLd} />
      <article className="max-w-3xl mx-auto px-6">
        <Breadcrumbs
          items={[
            { name: 'Ana Sayfa', path: '/tr' },
            { name: 'Blog', path: '/tr/blog' },
            { name: post.title },
          ]}
        />
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 text-xs text-foreground/50 mb-5">
            <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary font-semibold">{post.category}</span>
            <time dateTime={post.dateModified}>Güncelleme: {fmt(post.dateModified)}</time>
            <span>· {readingMinutes(post)} dk okuma</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tighter leading-[1.1] text-slate-900 dark:text-white mb-5">
            {post.title}
          </h1>
          <p className="text-sm text-foreground/50">Yazan: {AUTHOR_NAME}</p>
        </header>

        <Blocks blocks={post.blocks} />

        <FaqList faq={post.faq} />

        {programs.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-5">İlgili Programlar</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {programs.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/tr/services/${p.slug}`}
                    className="flex items-center justify-between gap-3 px-5 py-4 rounded-2xl border border-black/10 dark:border-white/10 hover:border-primary/40 transition-colors"
                  >
                    <span className="font-semibold text-slate-900 dark:text-white">{p.name}</span>
                    <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-5">Diğer Yazılar</h2>
            <ul className="space-y-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/tr/blog/${r.slug}`}
                    className="block px-5 py-4 rounded-2xl border border-black/10 dark:border-white/10 hover:border-primary/40 transition-colors"
                  >
                    <span className="block font-semibold text-slate-900 dark:text-white">{r.title}</span>
                    <span className="block text-sm text-foreground/55 mt-1">{r.excerpt}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/tr/blog" className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-primary">
              Tüm yazılar <ArrowRight className="w-4 h-4" />
            </Link>
          </section>
        )}
      </article>
    </div>
  );
}
