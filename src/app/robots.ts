import type { MetadataRoute } from 'next';
import { isPreview, site } from '@/content/site';

export default function robots(): MetadataRoute.Robots {
  if (isPreview) return { rules: { userAgent: '*', disallow: '/' } };

  // "*" also covers AI crawlers such as GPTBot, ClaudeBot and PerplexityBot.
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
