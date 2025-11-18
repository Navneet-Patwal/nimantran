import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/Uui/AddToCartButton";
import WishlistButton from "@/components/Uui/WishlistButton";
import { getProducts } from "@/lib/supabase";
import { products } from "@/data/products";



export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const prodt = products.find((p) => p.slug === slug);

  if (!prodt) notFound();

  // Suggested products (exclude current one)
  const suggested = products
    .filter((p) => p.slug !== slug)
    .sort(() => 0.5 - Math.random()) // random shuffle
    .slice(0, 4); // show 4 suggestions

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      {/* Product Details */}
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div
          className="rounded-2xl overflow-hidden shadow-lg"
        >
          <Image
            src={prodt.image}
            alt={prodt.name}
            width={600}
            height={400}
            className="object-cover w-full h-[420px]"
          />
        </div>

        <div
        >
          <h1 className="text-4xl font-bold mb-3">{prodt.name}</h1>
          <div className="prose prose-lg max-w-none prose-p:text-[#3f3f3f] prose-headings:text-[#2b2b2b] prose-a:text-[#a87d5d]" dangerouslySetInnerHTML={{ __html: prodt.description }} />
          <p className="text-emerald-700 text-2xl font-bold mb-6">
            ₹{prodt.price}
          </p>

          <div className="flex gap-3">
            <AddToCartButton productId={prodt.id} />
            <WishlistButton productId={prodt.id} />
          </div>
        </div>
      </div>

      {/* Similar Products */}
      <div className="mt-20">
        <h2 className="text-2xl font-semibold mb-8 text-gray-800">
          You may also like
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {suggested.map((item) => (
            <div
              key={item.slug}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl overflow-hidden transition"
            >
              <Link href={`/himalayan-products/${item.slug}`}>
                <Image
                  src={item.image}
                  alt={item.name}
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 text-center">
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-emerald-700 font-bold mt-1">
                    ₹{item.price}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
