
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import AddToCartButton from "@/components/Uui/AddToCartButton";
import WishlistButton from "@/components/Uui/WishlistButton";
// Example data (replace with API or DB later)
export const products = [
  {
    id: 1,
    slug: "pure-himalayan-ghee",
    name: "Pure Himalayan Ghee",
    price: 599,
    image:
      "https://images.unsplash.com/photo-1590147315472-e701a4775379?auto=format&fit=crop&q=80&w=686",
    description:
      "Hand-churned ghee made from Himalayan cow milk — rich, aromatic, and packed with essential nutrients for a wholesome diet.",
  },
  {
    id: 2,
    slug: "organic-wild-honey",
    name: "Organic Wild Honey",
    price: 449,
    image:
      "https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&q=80&w=687",
    description:
      "Collected from wild beehives in the upper Himalayas, this honey is raw, unfiltered, and bursting with natural antioxidants.",
  },
  {
    id: 3,
    slug: "pahadi-badam-almonds",
    name: "Pahadi Badam (Almonds)",
    price: 199,
    image:
      "https://images.unsplash.com/photo-1600188999986-331bec5f9a8d?auto=format&fit=crop&q=80&w=623",
    description:
      "Pure and crunchy Himalayan almonds grown at high altitudes — a perfect healthy snack for energy and vitality.",
  },
  {
    id: 4,
    slug: "himalayan-rock-salt",
    name: "Himalayan Rock Salt",
    price: 249,
    image:
      "https://images.unsplash.com/photo-1614759258004-39da973d3268?auto=format&fit=crop&q=80&w=688",
    description:
      "Natural pink salt mined from the ancient Himalayan rocks — rich in minerals and great for detoxifying the body.",
  },
  {
    id: 5,
    slug: "kedarnath-herbal-tea",
    name: "Kedarnath Herbal Tea",
    price: 349,
    image:
      "https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?auto=format&fit=crop&q=80&w=687",
    description:
      "A calming blend of Himalayan herbs and flowers inspired by Kedarnath’s serene valleys — promotes relaxation and wellness.",
  },
  {
    id: 6,
    slug: "pahadi-rajma-red-beans",
    name: "Pahadi Rajma (Red Beans)",
    price: 299,
    image:
      "https://plus.unsplash.com/premium_photo-1726729279950-224b83ae7a75?auto=format&fit=crop&q=80&w=1170",
    description:
      "Authentic Himalayan red beans known for their rich flavor and creamy texture — a staple in Pahadi kitchens.",
  },
  {
    id: 7,
    slug: "himalayan-turmeric-powder",
    name: "Himalayan Turmeric Powder",
    price: 179,
    image:
      "https://images.unsplash.com/photo-1606951444141-e5533feb55be?auto=format&fit=crop&q=80&w=735",
    description:
      "Golden turmeric sourced from Himalayan farms — high in curcumin, ideal for immunity and anti-inflammatory benefits.",
  },
  {
    id: 8,
    slug: "local-wool-muffler",
    name: "Local Wool Muffler",
    price: 799,
    image:
      "https://images.unsplash.com/photo-1634120455427-d4db69777fdc?auto=format&fit=crop&q=80&w=689",
    description:
      "Handwoven muffler made by local artisans using pure Himalayan wool — soft, warm, and naturally sustainable.",
  },
  {
    id: 9,
    slug: "organic-apricot-oil",
    name: "Organic Apricot Oil",
    price: 699,
    image:
      "https://images.unsplash.com/photo-1598871270151-656ee613656b?auto=format&fit=crop&q=80&w=689",
    description:
      "Cold-pressed apricot oil from Uttarakhand’s orchards — deeply nourishing for skin and hair, rich in vitamins A & E.",
  },
  {
    id: 10,
    slug: "himalayan-pickle-mixed",
    name: "Himalayan Pickle (Mixed)",
    price: 249,
    image:
      "https://images.unsplash.com/photo-1617854307432-13950e24ba07?auto=format&fit=crop&q=80&w=764",
    description:
      "A traditional mix of local Himalayan vegetables pickled with mountain spices — tangy, spicy, and full of nostalgia.",
  },
  {
    id: 11,
    slug: "local-millet-flour-mandua",
    name: "Local Millet Flour (Mandua)",
    price: 259,
    image:
      "https://images.unsplash.com/photo-1610725664285-7c57e6eeac3f?auto=format&fit=crop&q=80&w=687",
    description:
      "Stone-ground Mandua flour (finger millet) — a Himalayan superfood rich in fiber, calcium, and iron.",
  },
];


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
          <p className="text-gray-600 mb-5 leading-relaxed">
            {prodt.description}
          </p>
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
