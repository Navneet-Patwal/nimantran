'use client';

import React, { useRef, useState, useMemo, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  MessageCircle,
  BarChart3,
  ArrowRight,
} from 'lucide-react';

const categories = [
  'All',
  'Local Attractions',
  'Trekking & Nature',
  'Village Life',
  'Nearby Temples',
  'Travel Tips',
  'Food & Culture',
  'Accommodation',
];

type Post = {
  slug: string;
  category?: string;
  title: string;
  image?: string;
  date?: string;
  comments?: number;
  views?: number;
};

type Props = {
  posts: Post[];
};

const PAGE_SIZE = 4;

export default function TravelInsightClient({ posts }: Props) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return posts;
    return posts.filter((p) => p.category === selectedCategory);
  }, [posts, selectedCategory]);

  // Slice only visible posts
  const visiblePosts = useMemo(
    () => filtered.slice(0, visibleCount),
    [filtered, visibleCount]
  );

  // Reset on category change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selectedCategory]);

  // Intersection observer to trigger "load more"
  const handleObserver = useCallback((entries: IntersectionObserverEntry[]) => {
    const target = entries[0];
    if (target.isIntersecting) {
      setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, filtered.length));
    }
  }, [filtered.length]);

  useEffect(() => {
    const option = { root: null, rootMargin: '100px', threshold: 0.1 };
    const observer = new IntersectionObserver(handleObserver, option);
    if (loadMoreRef.current) observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [handleObserver]);

  const catRef = useRef<HTMLDivElement | null>(null);
  const scrollCategory = (dir: 'left' | 'right') => {
    const el = catRef.current;
    if (el) {
      const distance = el.clientWidth * 0.6;
      el.scrollBy({ left: dir === 'left' ? -distance : distance, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero Header */}
        <div className="relative mb-16 rounded-3xl overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=80"
            alt="Urgam Valley view"
            fill
            className="object-cover brightness-75"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
          <div className="relative z-10 py-24 md:py-32 text-center text-white max-w-3xl mx-auto px-6">
            <p className="text-sm uppercase tracking-widest text-lime-400 font-semibold mb-3">
              Our Blog
            </p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Stories from Urgam Valley</h1>
            <p className="text-white/90 text-lg leading-relaxed">
              Discover tips, travel guides, and local experiences shared by <br />
              <span className="text-lime-400 font-medium">Nimantran Homestay</span>.
            </p>
          </div>
        </div>

        {/* Category Buttons */}
        <div className="relative mb-12">
          <div
            ref={catRef}
            className="flex justify-center gap-3 overflow-x-auto scrollbar-hide px-6 py-2 scroll-smooth"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <Button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-all duration-300 ${
                    active
                      ? 'bg-primary text-white shadow-md scale-105'
                      : 'bg-white text-muted-foreground hover:bg-primary/10'
                  }`}
                >
                  {cat}
                </Button>
              );
            })}
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {visiblePosts.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="relative w-full h-52 overflow-hidden">
                <Image
                  src={post.image ?? '/assets/placeholder.jpg'}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 bg-black/70 text-white text-xs font-semibold px-3 py-1 rounded-md uppercase tracking-wide">
                  {post.category}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-semibold mb-4 line-clamp-2 leading-snug text-gray-900">
                  {post.title}
                </h3>

                <div className="flex items-center justify-between text-sm text-gray-500 border-t border-gray-100 pt-3">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {/* <div className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4" /> {post.comments ?? 0}
                    </div> */}
                    <div className="flex items-center gap-1">
                      <BarChart3 className="h-4 w-4" /> {post.views ?? 0}
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 flex justify-end">
                <Link
                  href={`/blogs/${post.slug}`}
                  className="h-10 w-10 bg-primary hover:bg-lime-600 rounded-full flex items-center justify-center text-white transition-all"
                >
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More Trigger */}
        {visibleCount < filtered.length && (
          <div ref={loadMoreRef} className="h-20 flex items-center justify-center mt-10">
            <Button
              variant="outline"
              onClick={() =>
                setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, filtered.length))
              }
              className="bg-white hover:bg-primary hover:text-white transition"
            >
              Load More
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
