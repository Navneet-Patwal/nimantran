'use client';

import { CalendarDays, MessageSquare, Eye } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { getBlogs } from '@/lib/supabase';

export const BlogSection = async () => {
     const blogs = await getBlogs();
  return (
    <section className="py-20 bg-muted/20">
      <div className="container px-4 md:lg:px-20">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-green-600 font-semibold tracking-widest uppercase">Useful Information</p>
          <h2 className="text-4xl md:text-5xl font-bold text-header mb-4">
            Urgam Valley Travel Insights
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover helpful travel guides, routes, and stories from Nimantran Homestay — your gateway to exploring Urgam Valley and beyond.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">
          {blogs.map((blog) => (
            <Link
              key={blog.slug}
              href={`/blogs/${blog.slug}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative w-full h-48">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-lg text-gray-900 mb-3 group-hover:text-primary transition-colors">
                  {blog.title}
                </h3>
                <div className="flex items-center text-sm text-gray-500 gap-4">
                  <div className="flex items-center gap-1">
                    <CalendarDays size={16} /> {blog.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageSquare size={16} /> {blog.comments}
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye size={16} /> {blog.views}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <Link
            href="/blogs"
            className="text-primary font-semibold hover:underline"
          >
            View all posts →
          </Link>
        </div>
      </div>
    </section>
  );
};
