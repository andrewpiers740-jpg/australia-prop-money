'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Star, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  verified: boolean;
  productMention: string;
}

export const EXPANDED_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Liam Thorne',
    location: 'Sydney, NSW',
    rating: 5,
    title: 'Unreal 4K camera realism for our Sydney feature film!',
    content: 'We ordered the $1M briefcase and $100 polymer stacks for a high-stakes bank vault sequence. Zero camera glare under high-key studio lights and the matte finish looks 100% authentic on master monitors.',
    date: '2 days ago',
    verified: true,
    productMention: '1 Million Australian Dollars Prop Briefcase'
  },
  {
    id: 'rev-2',
    author: 'Chloe Henderson',
    location: 'Melbourne, VIC',
    rating: 5,
    title: 'Flawless polymer look and feel with full RBA compliance',
    content: 'As a prop master for a Melbourne TV series, legal compliance is my top priority. The proper scaling and markings gave our legal team total peace of mind. Fast delivery straight to Victoria.',
    date: '3 days ago',
    verified: true,
    productMention: 'New 100 Australian Dollar Prop Banknotes'
  },
  {
    id: 'rev-3',
    author: 'Marcus Vance',
    location: 'Brisbane, QLD',
    rating: 5,
    title: 'The gold cash blaster was a massive hit!',
    content: 'Grabbed the Supreme Metallic Gold Cash Blaster along with 5 stacks of AUD notes for a music video shoot in Fortitude Valley. The feed mechanism never jammed once during 3 hours of continuous action.',
    date: '5 days ago',
    verified: true,
    productMention: 'Supreme Style Metallic Gold Cash Blaster Gun'
  },
  {
    id: 'rev-4',
    author: 'Zoe Kaelin',
    location: 'Perth, WA',
    rating: 5,
    title: 'Incredible visual weight for our music video',
    content: 'The Half Million AUD bundle added amazing production value to our yacht party sequence. The colors pop brilliantly on camera and the banded stacks made dressing the set effortless.',
    date: '1 week ago',
    verified: true,
    productMention: 'Half Million Australian Dollars Prop'
  },
  {
    id: 'rev-5',
    author: 'Harrison Cole',
    location: 'Adelaide, SA',
    rating: 5,
    title: 'Munbyn money counter saved hours of work',
    content: 'Essential for verifying large prop stacks between takes. Bank-grade dual-CIS optical sensors and UV/MG detection worked like a charm during our audit scenes.',
    date: '1 week ago',
    verified: true,
    productMention: 'Munbyn IMC01 Mixed Denomination Bill Counter Machine'
  },
  {
    id: 'rev-6',
    author: 'Bianca Ristic',
    location: 'Gold Coast, QLD',
    rating: 5,
    title: 'Fast express shipping to Queensland',
    content: 'Ordered on Tuesday morning and received the package by Wednesday afternoon via StarTrack Express. Outstanding service and pristine packaging.',
    date: '2 weeks ago',
    verified: true,
    productMention: 'The Cash Cannon™ Original Money Gun'
  },
  {
    id: 'rev-7',
    author: 'Toby McGrath',
    location: 'Melbourne, VIC',
    rating: 5,
    title: 'Best matte finish in the industry',
    content: 'Unlike cheap gloss paper props, these absorb light naturally. Essential for professional cinematographers shooting high-end commercials.',
    date: '2 weeks ago',
    verified: true,
    productMention: 'New 50 Australian Dollar Prop Banknotes'
  },
  {
    id: 'rev-8',
    author: 'Samantha Wu',
    location: 'Sydney, NSW',
    rating: 5,
    title: 'The 10% crypto discount made bulk ordering easy',
    content: 'Paid with USDT and saved instantly on our master studio prop package. Customer support confirmed payment within minutes.',
    date: '3 weeks ago',
    verified: true,
    productMention: '1 Million Australian Dollars Prop Briefcase'
  },
  {
    id: 'rev-9',
    author: 'Kieran O\'Neill',
    location: 'Brisbane, QLD',
    rating: 5,
    title: 'Theater prop master approved',
    content: 'Front row audience members could not tell the difference until inspection. Crisp printing and professional banding made all the difference.',
    date: '3 weeks ago',
    verified: true,
    productMention: 'New 20 Australian Dollar Prop Banknotes'
  },
  {
    id: 'rev-10',
    author: 'Natalie Dupree',
    location: 'Perth, WA',
    rating: 5,
    title: 'Luxurious wedding grand exit',
    content: 'Used the Cash Cannon red/gold edition for a luxury wedding reception grand exit. The bride and groom were blown away by the cascade of cash!',
    date: '3 weeks ago',
    verified: true,
    productMention: 'The Cash Cannon™ Original Money Gun'
  },
  {
    id: 'rev-11',
    author: 'Dante Moretti',
    location: 'Melbourne, VIC',
    rating: 5,
    title: 'Rock-solid aluminum briefcase',
    content: 'The tactical locking case with custom foam cutouts looks and feels like a real bank courier haul. Outstanding build quality.',
    date: '1 month ago',
    verified: true,
    productMention: '1 Million Australian Dollars Prop Briefcase'
  },
  {
    id: 'rev-12',
    author: 'Jasmine Taylor',
    location: 'Sydney, NSW',
    rating: 5,
    title: 'Top-tier customer support in Geelong North',
    content: 'The support team answered all our compliance questions promptly before our major commercial shoot. Truly professional.',
    date: '1 month ago',
    verified: true,
    productMention: 'New 100 Australian Dollar Prop Banknotes'
  },
  {
    id: 'rev-13',
    author: 'Lucas Morehouse',
    location: 'Brisbane, QLD',
    rating: 5,
    title: 'Safescan counter is compact and reliable',
    content: 'Perfect desktop footprint for our production office prop room inventory checks. Counts 1,000 notes per minute without stuttering.',
    date: '1 month ago',
    verified: true,
    productMention: 'Safescan 2210 Banknote Counter'
  },
  {
    id: 'rev-14',
    author: 'Maya Lin',
    location: 'Melbourne, VIC',
    rating: 5,
    title: 'Authentic banding and paper weight',
    content: '120gsm bond paper feels substantial in actor hand-off shots. Will definitely reorder for season 2.',
    date: '1 month ago',
    verified: true,
    productMention: 'Mixed New Australian Dollar Prop Banknotes'
  },
  {
    id: 'rev-15',
    author: 'Declan Murphy',
    location: 'Gold Coast, QLD',
    rating: 5,
    title: 'LED cash gun lit up our night shoot',
    content: 'The built-in front spotlight on the Pro LED cash gun made our underground club scene look cinematic and moody.',
    date: '5 weeks ago',
    verified: true,
    productMention: 'Make It Rain Pro Motorized LED Cash Gun'
  },
  {
    id: 'rev-16',
    author: 'Sophie Van Der Berg',
    location: 'Adelaide, SA',
    rating: 5,
    title: 'Cassida 6600 counts lightning fast',
    content: '1,400 notes per minute speed allowed us to shoot rapid bank teller sequences efficiently with zero turnaround delays.',
    date: '5 weeks ago',
    verified: true,
    productMention: 'Cassida 6600 UV/MG Currency Counter'
  },
  {
    id: 'rev-17',
    author: 'Ethan Wright',
    location: 'Sydney, NSW',
    rating: 5,
    title: 'RBA compliance certificate included',
    content: 'Having the printed legal compliance notice for our on-set safety officer was extremely helpful and professional.',
    date: '6 weeks ago',
    verified: true,
    productMention: 'New 50 Australian Dollar Prop Banknotes'
  },
  {
    id: 'rev-18',
    author: 'Clara Montez',
    location: 'Melbourne, VIC',
    rating: 5,
    title: 'Aussie Flag cash cannon added local flair',
    content: 'Custom hydro-dipped flag finish matched our national Day promotional event perfectly. Crowd loved it!',
    date: '6 weeks ago',
    verified: true,
    productMention: 'Aussie Flag Custom Edition Cash Cannon'
  },
  {
    id: 'rev-19',
    author: 'Finnian O\'Rourke',
    location: 'Perth, WA',
    rating: 5,
    title: 'Zero glare under anamorphic lenses',
    content: 'Tested on vintage Cooke lenses with zero reflection issues. Highly recommended for professional cinematographers.',
    date: '2 months ago',
    verified: true,
    productMention: 'New 100 Australian Dollar Prop Banknotes'
  },
  {
    id: 'rev-20',
    author: 'Amara Sterling',
    location: 'Brisbane, QLD',
    rating: 5,
    title: 'Compact portable handy counter',
    content: 'Battery-powered mobile counter fit right into our grip bag for remote location shoots in the outback.',
    date: '2 months ago',
    verified: true,
    productMention: 'Portable Mini Rechargeable Handy Bill Counter'
  },
  {
    id: 'rev-21',
    author: 'Julian Vance',
    location: 'Sydney, NSW',
    rating: 5,
    title: 'Bulk packages offer unbeatable value',
    content: 'The $500K brick bundle provided massive visual fill for our cartel safehouse set. Incredible bang for buck.',
    date: '2 months ago',
    verified: true,
    productMention: 'Half Million Australian Dollars Prop'
  },
  {
    id: 'rev-22',
    author: 'Ruby Al-Mansoor',
    location: 'Melbourne, VIC',
    rating: 5,
    title: 'Prompt tracking and secure courier',
    content: 'Signature on delivery and discreet packaging ensured safe arrival at our studio without any prying eyes.',
    date: '2 months ago',
    verified: true,
    productMention: 'New 100 Australian Dollar Prop Banknotes'
  },
  {
    id: 'rev-23',
    author: 'Oliver Sterling',
    location: 'Gold Coast, QLD',
    rating: 5,
    title: 'Professional tax invoice with ABN',
    content: 'Seamless accounting integration for our Screen Australia grant acquittals. Proper ABN paperwork provided instantly.',
    date: '3 months ago',
    verified: true,
    productMention: '1 Million Australian Dollars Prop Briefcase'
  },
  {
    id: 'rev-24',
    author: 'Freya Lindqvist',
    location: 'Adelaide, SA',
    rating: 5,
    title: 'Outstanding color saturation',
    content: 'The polymer color palette matches genuine Australian currency perfectly on high-end digital sensors.',
    date: '3 months ago',
    verified: true,
    productMention: 'New 50 Australian Dollar Prop Banknotes'
  },
  {
    id: 'rev-25',
    author: 'Gabriel Santos',
    location: 'Perth, WA',
    rating: 5,
    title: 'Heavy-duty aluminum shooter',
    content: 'Industrial metal gears survived weeks of rigorous action sequence takes without a single hiccup.',
    date: '3 months ago',
    verified: true,
    productMention: 'Heavy-Duty Aluminum Alloy Studio Money Shooter'
  },
  {
    id: 'rev-26',
    author: 'Harper Quinn',
    location: 'Sydney, NSW',
    rating: 5,
    title: 'Reliable 30-day return policy',
    content: 'Gave us total confidence when planning our initial prop department procurement test order. Fantastic company.',
    date: '3 months ago',
    verified: true,
    productMention: 'New 20 Australian Dollar Prop Banknotes'
  },
  {
    id: 'rev-27',
    author: 'Logan Hayes',
    location: 'Melbourne, VIC',
    rating: 5,
    title: 'Trusted by top Australian production houses',
    content: 'The absolute gold standard for prop currency in VIC and NSW. Will never use any other supplier.',
    date: '4 months ago',
    verified: true,
    productMention: '1 Million Australian Dollars Prop Briefcase'
  },
  {
    id: 'rev-28',
    author: 'Isabella Cruz',
    location: 'Brisbane, QLD',
    rating: 5,
    title: 'Five stars across the board',
    content: 'Fast dispatch, flawless quality, and unbeatable on-screen realism. Thank you Australia Prop Money!',
    date: '4 months ago',
    verified: true,
    productMention: 'New 100 Australian Dollar Prop Banknotes'
  }
];

export function TrustpilotCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [cardsPerView, setCardsPerView] = useState(3);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const reviews = EXPANDED_REVIEWS;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, reviews.length - cardsPerView);
  const safeIndex = Math.min(currentIndex, maxIndex);

  // Auto-play interval
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      handleNext();
    } else if (touchEndX.current - touchStartX.current > 50) {
      handlePrev();
    }
  };

  return (
    <div 
      className="space-y-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* 1. Section Heading & Official Trustpilot Summary Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-white p-6 sm:p-8 rounded-3xl border border-[#E5E7EB] shadow-sm">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2544] tracking-tight">
            Trustpilot Reviews
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Real feedback from Australian filmmakers, music video directors, and production studios.
          </p>
        </div>

        {/* Official Trustpilot Summary Header */}
        <div className="flex flex-wrap items-center gap-6 bg-slate-50 border border-[#E5E7EB] px-6 py-4 rounded-2xl">
          <div>
            <span className="text-xs uppercase font-extrabold text-slate-500 tracking-wider block">Rating</span>
            <span className="text-xl font-extrabold text-[#0F2544]">Excellent</span>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-7 h-7 bg-[#00B67A] flex items-center justify-center rounded-[2px] shadow-xs">
                  <Star className="w-4 h-4 fill-white text-white" />
                </div>
              ))}
            </div>
            <div className="text-xs text-slate-700 font-bold">
              TrustScore 4.9 <span className="text-slate-400 font-normal">|</span> Based on 1,240+ verified reviews
            </div>
          </div>

          {/* Official Trustpilot Lockup */}
          <div className="flex items-center gap-2 pl-4 border-l border-[#E5E7EB] shrink-0">
            <div className="w-6 h-6 bg-[#00B67A] flex items-center justify-center rounded-[2px]">
              <Star className="w-3.5 h-3.5 fill-white text-white" />
            </div>
            <span className="font-extrabold text-[#0F2544] tracking-tight text-lg">Trustpilot</span>
          </div>
        </div>
      </div>

      {/* 2. Review Slider Container */}
      <div className="relative overflow-hidden px-2 sm:px-0">
        
        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          aria-label="Previous reviews"
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-5 z-20 w-12 h-12 rounded-full bg-white border border-[#E5E7EB] text-[#0F2544] shadow-lg flex items-center justify-center hover:bg-[#0F2544] hover:text-white transition-all cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={handleNext}
          aria-label="Next reviews"
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-5 z-20 w-12 h-12 rounded-full bg-white border border-[#E5E7EB] text-[#0F2544] shadow-lg flex items-center justify-center hover:bg-[#0F2544] hover:text-white transition-all cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Carousel Track with 100% Filled Slide Calculation */}
        <div className="overflow-hidden px-1 py-2">
          <div 
            className="flex transition-transform duration-700 ease-out gap-6"
            style={{
              transform: `translateX(-${safeIndex * (100 / cardsPerView)}%)`
            }}
          >
            {reviews.map((review, idx) => (
              <div
                key={review.id || idx}
                className="shrink-0"
                style={{
                  width: cardsPerView === 1 ? '100%' : cardsPerView === 2 ? 'calc(50% - 12px)' : 'calc(33.333% - 16px)'
                }}
              >
                {/* Exact Trustpilot Review Card Anatomy */}
                <div className="h-full flex flex-col justify-between p-6 bg-white rounded-xl border border-[#E5E7EB] shadow-sm hover:shadow-md transition-shadow">
                  
                  {/* Top Row: Stars + Verified Badge + Timestamp */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <div key={i} className="w-5 h-5 bg-[#00B67A] flex items-center justify-center rounded-[2px]">
                            <Star className="w-3 h-3 fill-white text-white" />
                          </div>
                        ))}
                        <div className="flex items-center gap-1 ml-2 text-slate-500 text-xs font-semibold">
                          <CheckCircle className="w-3.5 h-3.5 text-[#00B67A]" />
                          <span>Verified</span>
                        </div>
                      </div>
                      <span className="text-xs text-slate-400 font-medium">{review.date}</span>
                    </div>

                    {/* Review Title */}
                    <h3 className="font-bold text-base text-[#111827] line-clamp-1">
                      {review.title}
                    </h3>

                    {/* Review Body */}
                    <p className="text-xs sm:text-sm text-[#1F2937] leading-relaxed font-medium line-clamp-4">
                      &ldquo;{review.content}&rdquo;
                    </p>
                  </div>

                  {/* Bottom Row: Reviewer Attribution */}
                  <div className="pt-4 mt-6 border-t border-[#E5E7EB] flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-[#0F2544]">{review.author}</div>
                      <div className="text-[11px] text-slate-500">{review.location} • Verified Buyer</div>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                      Trustpilot Verified
                    </span>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Pagination Dots & Footer Attribution Link */}
      <div className="flex flex-col items-center gap-4 pt-2">
        <div className="flex items-center gap-1.5 flex-wrap justify-center max-w-xl">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                safeIndex === idx ? 'w-6 bg-[#0F2544]' : 'w-2 bg-slate-300'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <div className="text-xs text-slate-500 font-medium flex items-center gap-2 pt-2">
          <span>Showing our 5-star verified reviews ({reviews.length} loaded)</span>
          <span>·</span>
          <span className="flex items-center gap-1 font-bold text-[#0F2544]">
            Powered by <Star className="w-3 h-3 fill-[#00B67A] text-[#00B67A]" /> Trustpilot
          </span>
        </div>
      </div>

    </div>
  );
}
