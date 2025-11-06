
import { getProducts } from '@/lib/supabase' 
import HimalayanStore from '@/components/Uui/ProductsPage';

export default async function BlogsPage() {
  // server-side fetch
  const products= await getProducts();
  return <HimalayanStore products={products}/>
}