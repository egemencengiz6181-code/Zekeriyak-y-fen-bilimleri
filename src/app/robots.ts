import type { MetadataRoute } from 'next';
import { ORIGIN } from '@/config/site';

// /tr/form burada ENGELLENMEZ: sayfa `noindex, follow` ile işaretli ve
// Google'ın bu etiketi görebilmesi için sayfayı tarayabilmesi gerekir.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: `${ORIGIN}/sitemap.xml`,
    host: ORIGIN,
  };
}
