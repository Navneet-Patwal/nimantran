import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Server client using service_role (use ONLY on server)
export const supabaseAdmin = () => {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  return createClient(supabaseUrl, key, {
    // don't expose to browser
    auth: { persistSession: false },
  });
};


interface Blog {
  id: number;
  slug: string;
  category?: string;
  title: string;
  image?: string;
  date?: string; // or Date
  content?: string;
  comments?: number;
  views?: number;
  author?: string;
  created_at?: string;
};

export async function getBlogs() {
  // server-side: prefer using service role if you have RLS restricting reads
  // const sb = supabaseAdmin();
  const sb = supabase; // if you allowed public reads with policy
  const { data, error } = await sb
    .from('blogs')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('getBlogs error', error);
    return [];
  }
  return data ?? [];
}

export async function getBlogBySlug(slug: string) {
  const sb = supabase; // or supabaseAdmin() if RLS requires
  const { data, error } = await sb
    .from('blogs')
    .select('*')
    .eq('slug', slug)
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error('getBlogBySlug error', error);
    return null;
  }
  return data ?? null;
}
export async function getProducts() {
  const { data, error } = await supabase.from('products').select('*').order('id');
  if (error) throw error;
  return data;
}