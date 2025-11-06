// app/blogs/page.tsx
import { getBlogs } from '@/lib/supabase';
import TravelInsightClient from '@/components/Uui/TravelInsightClient';
// ✅ Define Post type to match your Supabase rows
type Post = {
  slug: string;
  title: string;
  image?: string;
  category?: string;
  date?: string;
  comments?: number;
  views?: number;
};

export const revalidate = 60; // ✅ Revalidate every 60s (ISR for better performance)

export default async function BlogsPage() {
  let posts:Post[] = [];

  try {
    const { data, error } = await getBlogs();

    if (error) {
      console.error('Error fetching blogs:', error);
    } else {
      posts = data || [];
    }
  } catch (err) {
    console.error('Unexpected error:', err);
  }

  // ✅ Safety fallback to prevent client crash
  if (!posts || posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h2 className="text-2xl font-semibold mb-2">No blogs found 📝</h2>
        <p className="text-gray-500">Please check back later for new posts!</p>
      </div>
    );
  }

  return <TravelInsightClient posts={posts} />;
}
