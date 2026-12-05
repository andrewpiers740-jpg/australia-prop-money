import { MetadataRoute } from 'next';
import { SITE } from '@/src/config/site';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = `https://${SITE.domain}`;

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin/',
          '/api/admin/',
          '/cart/',
          '/checkout/',
          '/account/',
          '/order/',
          '/thank-you-order/',
          '/thank-you-contact/',
          '/thank-you-wholesale/',
        ],
      },
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'Claude-Web',
          'ClaudeBot',
          'PerplexityBot',
          'Google-Extended',
          'Applebot-Extended',
          'cohere-ai',
          'CCBot',
        ],
        allow: '/',
        disallow: [
          '/admin/',
          '/api/admin/',
          '/cart/',
          '/checkout/',
          '/account/',
          '/order/',
          '/thank-you-order/',
          '/thank-you-contact/',
          '/thank-you-wholesale/',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
