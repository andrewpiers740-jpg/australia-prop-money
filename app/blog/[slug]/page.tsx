import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Calendar, Clock, User, ArrowLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '@/src/data/blogs';
import { SITE } from '@/src/config/site';
import { JsonLd } from '@/src/components/JsonLd';
import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find(p => p.slug === slug);
  if (!post) return {};
  const keywords = [post.primaryKeyword || 'prop money australia', ...(post.secondaryKeywords || [])].filter(Boolean) as string[];
  const canonicalUrl = `https://australiapropmoney.com.au/blog/${post.slug}/`;
  return {
    title: post.title,
    description: post.excerpt,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${post.title} | ${SITE.name}`,
      description: post.excerpt,
      url: canonicalUrl,
      images: [{ url: post.image }],
      type: 'article',
    },
  };
}

export async function generateStaticParams() {
  return BLOG_POSTS.map(post => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find(p => p.slug === slug);

  if (!post) {
    notFound();
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': post.faqs.map(item => ({
      '@type': 'Question',
      'name': item.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': item.a,
      },
    })),
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    'headline': post.title,
    'description': post.excerpt,
    'author': {
      '@type': 'Person',
      'name': post.author,
    },
    'datePublished': post.publishedAt,
    'publisher': {
      '@type': 'Organization',
      'name': SITE.name,
      'url': SITE.domain,
    },
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      
      {/* JSON-LD Schemas */}
      <JsonLd data={faqSchema} />
      <JsonLd data={articleSchema} />

      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-slate-400">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <Link href="/blog/" className="hover:text-white transition-colors">Blog</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-amber-400 font-medium truncate max-w-xs">{post.title}</span>
      </nav>

      {/* Article Header */}
      <header className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-300 text-xs font-medium">
          <ShieldCheck className="w-4 h-4 text-blue-400" />
          <span>{post.category}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
          {post.title}
        </h1>

        <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-medium">
          {post.subtitle}
        </p>

        <div className="flex flex-wrap items-center gap-6 pt-2 pb-4 border-b border-slate-800 text-xs text-slate-400">
          <span className="flex items-center gap-1.5 text-slate-200 font-semibold">
            <User className="w-4 h-4 text-amber-500" />
            {post.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-amber-500" />
            {post.publishedAt}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-blue-400" />
            {post.readTime}
          </span>
        </div>
      </header>

      {/* Featured Image */}
      <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-xl">
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 896px"
          className="object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Article Body Content */}
      <div 
        className="prose prose-invert prose-amber max-w-none text-slate-300 text-sm sm:text-base leading-relaxed space-y-6 [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-white [&>h2]:mt-10 [&>h2]:mb-4 [&>p]:leading-relaxed"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* Back to Blog Footer Action */}
      <div className="pt-10 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href="/blog/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white hover:border-amber-500 transition-colors text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4 text-amber-500" />
          <span>Back to All Articles</span>
        </Link>
        <Link
          href="/shop/"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors text-xs font-bold shadow-md"
        >
          <span>Explore Prop Currency Catalog</span>
        </Link>
      </div>

    </div>
  );
}
