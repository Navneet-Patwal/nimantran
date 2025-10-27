"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";

export default function WishlistButton({ productId }: { productId: number }) {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wish = isWishlisted(productId);

  return (
    <motion.button
      onClick={() => toggleWishlist(productId)}
      whileTap={{ scale: 0.9 }}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-emerald-200"
    >
      <Heart className={wish ? "text-rose-500 fill-rose-500" : "text-gray-500"} />
      <span className={wish ? "text-rose-500" : "text-gray-700"}>
        {wish ? "Wishlisted" : "Add to Wishlist"}
      </span>
    </motion.button>
  );
}
