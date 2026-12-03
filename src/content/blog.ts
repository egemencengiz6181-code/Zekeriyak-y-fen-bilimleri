import type { BlogPost } from './types';
import { lgsPosts } from './blog-lgs';
import { genelPosts } from './blog-genel';

/** Tüm yazılar — en yeni önce. */
export const posts: BlogPost[] = [...lgsPosts, ...genelPosts].sort((a, b) =>
  b.datePublished.localeCompare(a.datePublished)
);

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

/** Bloklardaki düz metin kelime sayısı → okuma süresi (dk). */
export function readingMinutes(post: BlogPost): number {
  const text = post.blocks
    .map((b) => {
      switch (b.type) {
        case 'ul':
        case 'ol':
          return b.items.join(' ');
        case 'table':
          return [...b.head, ...b.rows.flat()].join(' ');
        case 'cta':
          return `${b.title} ${b.text}`;
        default:
          return b.text;
      }
    })
    .join(' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.round(words / 200));
}
