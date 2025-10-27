"use client";

import Image from "next/image";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { products } from "@/app/himalayan-products/[slug]/page"; // ✅ adjust if your products file is elsewhere
import { Button } from "@/components/ui/button";
import { Heart, Trash2 } from "lucide-react";
import { motion } from "framer-motion";

export default function WishlistPage() {
  const { wishlist, toggleWishlist } = useWishlist();

  // Match products that are in the wishlist
  const wishlistItems = products.filter((p) => wishlist.includes(p.id));

  if (wishlistItems.length === 0)
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center px-6">
        <Heart className="h-12 w-12 text-rose-400 mb-4" />
        <h2 className="text-2xl font-semibold mb-2">Your wishlist is empty 💔</h2>
        <p className="text-gray-600 mb-6">
          Browse our Himalayan products and add your favorites to your wishlist.
        </p>
        <Link href="/himalayan-products">
          <Button className="bg-primary text-white hover:bg-primary/90 px-6 py-3 rounded-xl">
            Explore Products
          </Button>
        </Link>
      </div>
    );

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-header mb-10 text-center">Your Wishlist ❤️</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {wishlistItems.map((product, index) => (
          <motion.div
            key={product.id}
            className="relative bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition group"
            whileHover={{ scale: 1.03 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            {/* Remove button */}
            <motion.button
              onClick={() => toggleWishlist(product.id)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-md hover:bg-white transition"
              whileTap={{ scale: 0.9 }}
            >
              <Trash2 className="h-5 w-5 text-rose-500" />
            </motion.button>

            {/* Image */}
            <Link href={`/himalayan-products/${product.slug}`}>
              <Image
                src={product.image}
                alt={product.name}
                width={400}
                height={300}
                className="w-full h-56 object-cover"
              />
            </Link>

            {/* Info */}
            <div className="p-4 text-center">
              <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
              <p className="text-emerald-700 font-bold mb-3">₹{product.price}</p>
              <Link href={`/himalayan-products/${product.slug}`}>
                <Button className="bg-primary text-white px-4 py-2 rounded-xl font-medium hover:bg-emerald-700 transition">
                  View Details
                </Button>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
