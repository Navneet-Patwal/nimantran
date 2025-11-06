// components/TravelInsightClient.tsx
'use client';

import React, { useRef, useState, useMemo } from 'react';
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
  // add other fields as necessary
};

type Props = {
  posts: Post[]; // passed from server
};

const PAGE_SIZE = 4;

export default function TravelInsightClient({ posts }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [page, setPage] = useState<number>(1);
  const catRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    if (!posts) return [];
    if (selectedCategory === 'All') return posts;
    return posts.filter((p) => p.category === selectedCategory);
  }, [posts, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pagePosts = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const scrollCategory = (dir: 'left' | 'right') => {
    const el = catRef.current;
    if (!el) return;
    const distance = el.clientWidth * 0.6;
    el.scrollBy({ left: dir === 'left' ? -distance : distance, behavior: 'smooth' });
  };

  // when selectedCategory changes, reset to page 1
  React.useEffect(() => {
    setPage(1);
  }, [selectedCategory]);

  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="relative mb-16 rounded-3xl overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=80"
              alt="Urgam Valley view"
              fill
              className="object-cover brightness-75"
              priority
            />
          </div>
          <div className="relative z-10 py-24 md:py-32 text-center text-white max-w-3xl mx-auto px-6">
            <p className="text-sm md:text-base uppercase tracking-widest text-lime-400 font-semibold mb-3">
              Our Blog
            </p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Stories from Urgam Valley</h1>
            <p className="text-white/90 text-lg leading-relaxed">
              Discover tips, travel guides, and local experiences shared by <br />
              <span className="text-lime-400 font-medium">Nimantran Homestay</span>.
            </p>
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60"></div>
        </div>

        {/* Category carousel */}
        <div className="relative mb-12">
          <div
            className="flex justify-center gap-3 overflow-x-auto scrollbar-hide px-6 py-2 scroll-smooth"
            ref={catRef}
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <Button
                  key={cat}
                  aria-label="category filter"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-all duration-300 shadow-sm
                    ${
                      active
                        ? 'bg-primary text-white shadow-md scale-105'
                        : 'bg-white text-muted-foreground hover:bg-primary/10 hover:text-foreground'
                    }`}
                >
                  {cat}
                </Button>
              );
            })}
          </div>
        </div>

        {/* Posts grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {pagePosts.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="relative w-full h-52 overflow-hidden">
                <Image
                  src={post.image ?? '/assets/placeholder.jpg'}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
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
                    <div className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4" /> {post.comments ?? 0}
                    </div>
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

        {/* Pagination */}
        <div className="mt-14 flex items-center justify-center gap-2">
          <Button
            variant="ghost"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="rounded-full h-10 w-10 hover:bg-primary/10"
          >
            <ChevronLeft />
          </Button>

          {Array.from({ length: totalPages }).map((_, i) => {
            const p = i + 1;
            const active = p === page;
            return (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-200
                  ${
                    active
                      ? 'bg-primary text-white shadow-md scale-105'
                      : 'bg-white text-muted-foreground hover:bg-primary/10'
                  }`}
              >
                {p}
              </button>
            );
          })}

          <Button
            variant="ghost"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="rounded-full h-10 w-10 hover:bg-primary/10"
          >
            <ChevronRight />
          </Button>
        </div>
      </div>
    </section>
  );
}
