'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Star, CheckCircle, Search, ShieldCheck, ChevronRight, Filter, ThumbsUp } from 'lucide-react';
import { REVIEWS, TRUSTPILOT_STATS, Review } from '@/src/data/reviews';
import { SITE } from '@/src/config/site';

export default function ReviewsPage() {
  const [selectedRating, setSelectedRating] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(24);

  const filteredReviews = useMemo(() => {
    return REVIEWS.filter(review => {
      const matchesRating = selectedRating === 'all' || review.rating === selectedRating;
      const matchesSearch =
        review.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        review.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        review.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (review.productMention && review.productMention.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesRating && matchesSearch;
    });
  }, [selectedRating, searchQuery]);

  const displayedReviews = filteredReviews.slice(0, visibleCount);

  const ratingCounts = useMemo(() => {
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    REVIEWS.forEach(r => {
      if (counts[r.rating as keyof typeof counts] !== undefined) {
        counts[r.rating as keyof typeof counts]++;
      }
    });
    return counts;
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-slate-400">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-amber-400 font-medium">Trustpilot Verified Reviews</span>
      </nav>

      {/* Trustpilot TrustBox Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          
          {/* Left: Overall Score */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Official Trustpilot Verified Integration</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Customer Reviews &amp; Ratings
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Real feedback from Australian and international prop masters, filmmakers, music video directors, and event producers who trust {SITE.name}.
            </p>
          </div>

          {/* Right: TrustScore Card */}
          <div className="flex items-center gap-6 bg-slate-950 border border-slate-800 p-6 rounded-2xl shadow-inner shrink-0">
            <div className="text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-white">
                {TRUSTPILOT_STATS.score}
              </div>
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                {TRUSTPILOT_STATS.trustScoreLabel}
              </div>
            </div>

            <div className="space-y-2 border-l border-slate-800 pl-6">
              {/* Trustpilot green stars */}
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-6 h-6 bg-[#00b67a] flex items-center justify-center rounded-xs shadow-sm">
                    <Star className="w-4 h-4 fill-white text-white" />
                  </div>
                ))}
              </div>
              <div className="text-xs text-slate-300 font-medium">
                Based on <strong className="text-white font-bold">{TRUSTPILOT_STATS.totalReviews} verified reviews</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Rating breakdown bars */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 pt-6 border-t border-slate-800">
          {[5, 4, 3, 2, 1].map(stars => {
            const count = ratingCounts[stars as keyof typeof ratingCounts];
            const pct = Math.round((count / REVIEWS.length) * 100);
            return (
              <button
                key={stars}
                onClick={() => setSelectedRating(selectedRating === stars ? 'all' : stars)}
                className={`flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${
                  selectedRating === stars
                    ? 'bg-amber-500/10 border-amber-500 text-white'
                    : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-1 text-xs font-bold text-amber-400">
                  <span>{stars}</span>
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                </div>
                <div className="flex-1 bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${pct}%` }} />
                </div>
                <span className="text-[11px] font-mono text-slate-400">{count}</span>
              </button>
            );
          })}
        </div>

      </div>

      {/* Search & Filter Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search reviews by keyword, product, or author..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs text-slate-400 font-medium">Filter:</span>
          <select
            value={selectedRating === 'all' ? 'all' : String(selectedRating)}
            onChange={e => setSelectedRating(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            className="bg-slate-950 border border-slate-800 text-white text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-amber-500"
          >
            <option value="all">All Ratings ({REVIEWS.length})</option>
            <option value="5">5 Stars ({ratingCounts[5]})</option>
            <option value="4">4 Stars ({ratingCounts[4]})</option>
            <option value="3">3 Stars ({ratingCounts[3]})</option>
            <option value="2">2 Stars ({ratingCounts[2]})</option>
            <option value="1">1 Star ({ratingCounts[1]})</option>
          </select>
        </div>
      </div>

      {/* Review Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedReviews.map(review => (
          <div
            key={review.id}
            className="flex flex-col justify-between p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all shadow-md space-y-4"
          >
            <div className="space-y-3">
              {/* Trustpilot Green Stars */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <div key={i} className="w-5 h-5 bg-[#00b67a] flex items-center justify-center rounded-xs">
                      <Star className="w-3.5 h-3.5 fill-white text-white" />
                    </div>
                  ))}
                  {[...Array(5 - review.rating)].map((_, i) => (
                    <div key={i} className="w-5 h-5 bg-slate-800 flex items-center justify-center rounded-xs">
                      <Star className="w-3.5 h-3.5 fill-slate-600 text-slate-600" />
                    </div>
                  ))}
                </div>
                <span className="text-[11px] text-slate-500 font-medium">{review.date}</span>
              </div>

              {/* Title */}
              <h3 className="font-bold text-sm text-white leading-snug">
                {review.title}
              </h3>

              {/* Content */}
              <p className="text-xs text-slate-300 leading-relaxed">
                {review.content}
              </p>

              {/* Product mention tag */}
              {review.productMention && (
                <div className="inline-block px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-[11px] text-amber-400 font-medium">
                  Ordered: {review.productMention}
                </div>
              )}
            </div>

            {/* Footer Author & Verified Badge */}
            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <div>
                <div className="font-bold text-white">
                  {review.author}
                </div>
                <div className="text-[11px] text-slate-400">
                  {review.location}
                </div>
              </div>

              {review.verified && (
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-[10px] font-semibold">
                  <CheckCircle className="w-3 h-3 text-emerald-400" />
                  <span>Verified Purchase</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      {visibleCount < filteredReviews.length && (
        <div className="text-center pt-6">
          <button
            onClick={() => setVisibleCount(prev => prev + 24)}
            className="px-8 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg transition-all cursor-pointer"
          >
            Load More Reviews ({filteredReviews.length - visibleCount} remaining)
          </button>
        </div>
      )}

      {filteredReviews.length === 0 && (
        <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <p className="text-slate-400 text-sm">No reviews found matching your search criteria.</p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedRating('all'); }}
            className="px-4 py-2 bg-amber-500 text-slate-950 font-bold rounded-xl text-xs hover:bg-amber-400"
          >
            Reset Filters
          </button>
        </div>
      )}

    </div>
  );
}
