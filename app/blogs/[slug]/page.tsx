import { blogs } from "@/data/blogs";
import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { getBlogs, getBlogBySlug } from "@/lib/supabase";


export default async function Blog({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blogs = await getBlogs();
  console.log(blogs);
  const blog = await getBlogBySlug(slug);

  if (!blog) notFound();

  return (
    <main className="min-h-screen  bg-[#faf8f5] text-header">
      <section className="max-w-3xl mx-auto px-4 py-10">
        <Link
          href="/blogs"
          className="inline-flex items-center text-sm  mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to all blogs
        </Link>

        <article className="space-y-8">
          {blog.image && (
            <div className="relative w-full h-[300px] md:h-[450px] overflow-hidden rounded-2xl shadow-sm">
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}

          <div className="text-center space-y-4">
            <h1 className="text-3xl md:text-5xl  font-semibold text-header">
              {blog.title}
            </h1>
            <p className="text-sm text-[#7c6f64]">
              {blog.date} • {"Homestay Team"}
            </p>
          </div>

          <Card className="bg-white/80 backdrop-blur-sm border-none shadow-md rounded-2xl p-6 leading-relaxed">
            <CardContent className="prose prose-lg max-w-none prose-p:text-[#3f3f3f] prose-headings:text-[#2b2b2b] prose-a:text-[#a87d5d]">
              <div
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />
            </CardContent>
          </Card>

          <div className="mt-12 border-t border-[#e5e1dc] pt-6 text-center text-[#7c6f64]">
            <p className="text-sm">
              Thank you for reading — we hope this story inspires your next
              homestay adventure 🌿
            </p>
          </div>
        </article>
      </section>
    </main>
  );
}
