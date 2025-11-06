"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ChevronDown, LucidePackageSearch,Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products";
import AddToCartButton from "@/components/Uui/AddToCartButton";

type Product = {
  id: number;
  slug: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category?: string;
};

type Props = {
  products: Product[];
};


export default function HimalayanStore({products}:Props) {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();


  return (
    <main>
      {/* Header */}
      <h1 className="text-2xl mb-4 lg:md:mx-20 lg:md:text-left text-center font-bold text-primary">
        Himalayan Products Store
      </h1>

      {/* Hero */}
      <section
        className="relative min-h-[80vh] text-center mb-4  py-20 px-6 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1761048168516-337c853bcf11?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1332')",
        }}
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-header/40" />

        {/* Content */}
        <div className="relative z-10 max-w-3xl mx-auto my-auto text-white">
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Authentic Treasures from the Himalayas
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-gray-100"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Discover locally crafted, organic, and natural products from the
            heart of the Himalayas — delivered with purity and love.
          </motion.p>
        </div>

        <motion.button
          name="Urgam Valley Video"
          className="absolute ripple-glow bottom-1/2 translate-y-2/2 left-1/2 -translate-x-1/2 rounded-full bg-primary hover:bg-primary/90 h-14 w-14 relative shadow-2xl flex glow-animation shimmer items-center justify-center"
          animate={{
            y: [0, 80, 0], 
          }}
          transition={{
            duration: 3, // slow, smooth
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <LucidePackageSearch className="h-6 w-6 text-white" />

          {/* Smooth pulsing ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary"
            animate={{
              scale: [1, 1.6, 1],
              opacity: [0.9, 0, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.button>
        <motion.p className="translate-y-12/2 font-bold text-gray-100 ">Scroll to Explore</motion.p>
      </section>

      {/* Product Grid */}
       <section className="px-6 pb-20">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {products.map((product, index) => {
            const isWishlisted = wishlist.includes(product.id);

            return (
              <motion.div
                key={product.id}
                className="relative bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition group"
                whileHover={{ scale: 1.03 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                {/* Wishlist Button */}
                <motion.button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-md hover:bg-white transition"
                  whileTap={{ scale: 0.8 }}
                >
                  <Heart
                    className={`h-5 w-5 transition-colors ${
                      isWishlisted
                        ? "fill-rose-500 text-rose-500"
                        : "text-gray-400"
                    }`}
                  />
                </motion.button>

                {/* Product Image */}
                <Link href={`/himalayan-products/${product.slug}`}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={400}
                    height={300}
                    className="w-full h-56 object-cover"
                  />
                </Link>

                {/* Product Info */}
                <div className="p-4 text-center">
                  <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                  <p className="text-emerald-700 font-bold mb-3">
                    ₹{product.price}
                  </p>
                  <AddToCartButton productId={product.id}/>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
