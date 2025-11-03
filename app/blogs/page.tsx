'use client';

import { useRef, useState, useMemo } from 'react';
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

const posts = [
  {
    slug: 'how-to-reach-urgam-valley',
    category: 'Local Attractions',
    title: 'How to Reach Urgam Valley: Complete Travel Guide',
    image: 'https://images.unsplash.com/photo-1677924519638-7add87a25cb0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170',
    date: 'Oct 20 2025',
    comments: 18,
    views: 894,
  },
  {
    slug: 'kalpeshwar-temple-guide',
    category: 'Nearby Temples',
    title: 'Kalpeshwar Temple: A Peaceful Walk from Nimantran Homestay',
    image: 'https://images.unsplash.com/photo-1590246496809-b7f4b9025118?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
    date: 'Oct 22 2025',
    comments: 24,
    views: 1021,
  },
  {
    slug: 'urgam-trails-top5',
    category: 'Trekking & Nature',
    title: 'Top 5 Nature Trails Around Urgam Valley',
    image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80',
    date: 'Oct 23 2025',
    comments: 30,
    views: 1345,
  },
  {
    slug: 'nimantran-homestay-experience',
    category: 'Village Life',
    title: 'Experience Authentic Hospitality at Nimantran Homestay',
    image: 'https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=800&q=80',
    date: 'Oct 25 2025',
    comments: 16,
    views: 987,
  },
  {
    slug: 'urgam-food-guide',
    category: 'Food & Culture',
    title: 'Local Delicacies of Urgam: What to Eat at Nimantran Homestay',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1371',
    date: 'Oct 26 2025',
    comments: 21,
    views: 1120,
  },
  {
    slug: 'photography-in-urgam',
    category: 'Travel Tips',
    title: 'Photography Spots Around Urgam You Shouldn’t Miss',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    date: 'Oct 27 2025',
    comments: 13,
    views: 854,
  },
  {
    slug: 'best-time-to-visit-urgam',
    category: 'Travel Tips',
    title: 'Best Time to Visit Urgam Valley for a Peaceful Stay',
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80',
    date: 'Oct 28 2025',
    comments: 19,
    views: 978,
  },
  {
    slug: 'local-festivals-urgam',
    category: 'Food & Culture',
    title: 'Local Festivals and Cultural Events in Urgam Valley',
    image: 'https://images.unsplash.com/photo-1606471191009-63994c53433b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=627',
    date: 'Oct 29 2025',
    comments: 22,
    views: 1012,
  },
  {
    slug: 'homestay-benefits',
    category: 'Accommodation',
    title: 'Why Choose Nimantran Homestay Over Hotels',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80',
    date: 'Oct 30 2025',
    comments: 15,
    views: 750,
  },
  {
    slug: 'eco-friendly-tourism',
    category: 'Trekking & Nature',
    title: 'Eco-Friendly Tourism Practices in Urgam Valley',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
    date: 'Oct 31 2025',
    comments: 18,
    views: 905,
  },
  {
    slug: 'temples-around-urgam',
    category: 'Nearby Temples',
    title: 'Hidden Temples Around Urgam You Should Explore',
    image: 'https://images.unsplash.com/photo-1698723985345-f1456340f0a0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170',
    date: 'Nov 1 2025',
    comments: 25,
    views: 1189,
  },
  {
    slug: 'village-life-urgam',
    category: 'Village Life',
    title: 'Life in Urgam: A Peek into Local Traditions',
    image: 'https://images.unsplash.com/photo-1580136579312-94651dfd596d?auto=format&fit=crop&w=800&q=80',
    date: 'Nov 2 2025',
    comments: 12,
    views: 643,
  },
  {
    slug: 'short-treks-around-urgam',
    category: 'Trekking & Nature',
    title: 'Short Treks Near Urgam for Beginners',
    image: 'https://images.unsplash.com/photo-1581526065478-73d78bd61a8d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
    date: 'Nov 3 2025',
    comments: 14,
    views: 678,
  },
  {
    slug: 'yoga-in-the-himalayas',
    category: 'Trekking & Nature',
    title: 'Yoga and Meditation Spots in Urgam Valley',
    image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80',
    date: 'Nov 4 2025',
    comments: 9,
    views: 589,
  },
  {
    slug: 'stories-from-nimantran',
    category: 'Village Life',
    title: 'Heartwarming Stories from Guests at Nimantran Homestay',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
    date: 'Nov 5 2025',
    comments: 20,
    views: 1014,
  },
  {
    slug: 'rivers-of-urgam',
    category: 'Local Attractions',
    title: 'Rivers and Streams That Bring Life to Urgam Valley',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    date: 'Nov 6 2025',
    comments: 17,
    views: 884,
  },
  {
    slug: 'travel-packing-list',
    category: 'Travel Tips',
    title: 'Travel Packing List for Your Trip to Urgam Valley',
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80',
    date: 'Nov 7 2025',
    comments: 10,
    views: 532,
  },
  {
    slug: 'winter-in-urgam',
    category: 'Local Attractions',
    title: 'Winter Wonderland: Visiting Urgam Valley in December',
    image: 'https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=800&q=80',
    date: 'Nov 8 2025',
    comments: 28,
    views: 1256,
  },
  {
    slug: 'local-markets-urgam',
    category: 'Food & Culture',
    title: 'Exploring the Local Markets of Urgam Valley',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80',
    date: 'Nov 9 2025',
    comments: 19,
    views: 745,
  },
  {
    slug: 'monsoon-urgam-valley',
    category: 'Trekking & Nature',
    title: 'Monsoon in Urgam Valley: A Photographer’s Paradise',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    date: 'Nov 10 2025',
    comments: 23,
    views: 1103,
  },
];


const PAGE_SIZE = 4;

export default function TravelInsight() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [page, setPage] = useState<number>(1);
  const catRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return posts;
    return posts.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pagePosts = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const scrollCategory = (dir: 'left' | 'right') => {
    const el = catRef.current;
    if (!el) return;
    const distance = el.clientWidth * 0.6;
    el.scrollBy({ left: dir === 'left' ? -distance : distance, behavior: 'smooth' });
  };

  return (
    <section className="py-20  bg-gradient-to-b from-muted/30 to-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Blog Header with Background Image */}
<div className="relative mb-16 rounded-3xl overflow-hidden">
  {/* Background image */}
  <div className="absolute  inset-0">
    <Image
      src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=80"
      alt="Urgam Valley view"
      fill
      className="object-cover brightness-75"
      priority
    />
  </div>

  {/* Overlay content */}
  <div className="relative z-10 py-24 md:py-32 text-center text-white max-w-3xl mx-auto px-6">
    <p className="text-sm md:text-base uppercase tracking-widest text-lime-400 font-semibold mb-3">
      Our Blog
    </p>
    <h1 className="text-4xl md:text-5xl font-bold mb-4">
      Stories from Urgam Valley
    </h1>
    <p className="text-white/90 text-lg leading-relaxed">
      Discover tips, travel guides, and local experiences shared by <br />
      <span className="text-lime-400 font-medium">Nimantran Homestay</span>.
    </p>
  </div>

  {/* Gradient overlay for readability */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60"></div>
</div>

        {/* Category carousel */}
        <div className="relative mb-12">
          <div className="flex justify-center gap-3 overflow-x-auto scrollbar-hide px-6 py-2 scroll-smooth" ref={catRef}>
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-all duration-300 shadow-sm
                    ${
                      active
                        ? 'bg-primary text-white shadow-md scale-105'
                        : 'bg-white text-muted-foreground hover:bg-primary/10 hover:text-foreground'
                    }`}
                >
                  {cat}
                </button>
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
              {/* Image */}
              <div className="relative w-full h-52 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-black/70 text-white text-xs font-semibold px-3 py-1 rounded-md uppercase tracking-wide">
                  {post.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-semibold mb-4 line-clamp-2 leading-snug text-gray-900">
                  {post.title}
                </h3>

                {/* Meta info */}
                <div className="flex items-center justify-between text-sm text-gray-500 border-t border-gray-100 pt-3">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4" /> {post.comments}
                    </div>
                    <div className="flex items-center gap-1">
                      <BarChart3 className="h-4 w-4" /> {post.views}
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow button */}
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
