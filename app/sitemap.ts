import { MetadataRoute } from 'next';
import { SITE } from '@/src/config/site';
import { PRODUCTS, CATEGORIES, AUD_SUBCATEGORIES } from '@/src/data/products';
import { BLOG_POSTS } from '@/src/data/blogs';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${SITE.domain}`;
  const fixedLastMod = '2026-12-01T00:00:00.000Z';

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: fixedLastMod,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/shop/`,
      lastModified: fixedLastMod,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/`,
      lastModified: fixedLastMod,
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about/`,
      lastModified: fixedLastMod,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/compliance/`,
      lastModified: fixedLastMod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/wholesale/`,
      lastModified: fixedLastMod,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/faq/`,
      lastModified: fixedLastMod,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact/`,
      lastModified: fixedLastMod,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/reviews/`,
      lastModified: fixedLastMod,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/prop-money-guide/`,
      lastModified: fixedLastMod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/shipping/`,
      lastModified: fixedLastMod,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/returns/`,
      lastModified: fixedLastMod,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  const mainCategories = CATEGORIES.map(cat => ({
    url: `${baseUrl}/shop/${cat.slug}/`,
    lastModified: fixedLastMod,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const subCategories = AUD_SUBCATEGORIES.map(sub => ({
    url: `${baseUrl}/shop/${sub.slug}/`,
    lastModified: fixedLastMod,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const productRoutes: MetadataRoute.Sitemap = PRODUCTS.map(prod => ({
    url: `${baseUrl}/shop/${prod.category}/${prod.slug}/`,
    lastModified: fixedLastMod,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map(post => ({
    url: `${baseUrl}/blog/${post.slug}/`,
    lastModified: fixedLastMod,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...mainCategories, ...subCategories, ...productRoutes, ...blogRoutes];
}
