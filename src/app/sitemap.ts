import type { MetadataRoute } from 'next';
import { ORIGIN, PROGRAMS } from '@/config/site';
import { posts } from '@/content/blog';
import { regions } from '@/content/regions';

// Yalnızca indekslenecek sayfalar. /tr/form (reklam landing, noindex) bilerek yok.
// Tek dilli site: hreflang alternatifleri sayfaların <head>'inde (tr + x-default).
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const url = (path: string) => `${ORIGIN}/tr${path}`;

  const staticPages: MetadataRoute.Sitemap = [
    { url: url(''), lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: url('/services'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/about'), lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: url('/rehberlik'), lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/references'), lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: url('/contact'), lastModified: now, changeFrequency: 'yearly', priority: 0.8 },
    { url: url('/blog'), lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: url('/bolgeler'), lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
  ];

  const programPages: MetadataRoute.Sitemap = PROGRAMS.map((p) => ({
    url: url(`/services/${p.slug}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  const regionPages: MetadataRoute.Sitemap = regions.map((r) => ({
    url: url(`/bolgeler/${r.slug}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const blogPages: MetadataRoute.Sitemap = posts.map((p) => ({
    url: url(`/blog/${p.slug}`),
    lastModified: new Date(p.dateModified),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const legalPages: MetadataRoute.Sitemap = ['/kvkk-aydinlatma-metni', '/gizlilik-politikasi'].map((p) => ({
    url: url(p),
    lastModified: now,
    changeFrequency: 'yearly',
    priority: 0.2,
  }));

  return [...staticPages, ...programPages, ...regionPages, ...blogPages, ...legalPages];
}
