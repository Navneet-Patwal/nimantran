
import { getBlogs } from '@/lib/supabase' 
import TravelInsightClient from '@/components/Uui/TravelInsightClient'

export default async function BlogsPage() {
  // server-side fetch
  const posts = await getBlogs();
  return <TravelInsightClient posts={posts} />;
}