"use client";

import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";
import { Minus, Plus } from "lucide-react";

export default function AddToCartButton({ productId }: { productId: number }) {
  const { cart, addToCart, removeFromCart, updateQuantity } = useCart();
  const item = cart.find((item) => item.id === productId);
  const [quantity, setQuantity] = useState(item?.quantity || 0);

  useEffect(() => {
    setQuantity(item?.quantity || 0);
  }, [item]);

  const handleAdd = () => {
    if (quantity === 0) {
      addToCart(productId);
      setQuantity(1);
    } else {
      const newQty = quantity + 1;
      setQuantity(newQty);
      updateQuantity(productId, newQty);
    }
  };

  const handleSubtract = () => {
    if (quantity > 1) {
      const newQty = quantity - 1;
      setQuantity(newQty);
      updateQuantity(productId, newQty);
    } else {
      removeFromCart(productId);
      setQuantity(0);
    }
  };

  // If item not added yet
  if (quantity === 0) {
    return (
      <motion.button
        onClick={handleAdd}
        whileTap={{ scale: 0.95 }}
        className="px-5 py-3 rounded-xl text-white bg-primary hover:bg-primary/90 shadow-md"
      >
        Add to Cart
      </motion.button>
    );
  }

  // If item is added — show qty control
  return (
    <motion.div
      className="flex items-center justify-center gap-3 bg-primary text-white rounded-xl px-4 py-2"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
    >
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={handleSubtract}
        className="rounded-full p-2 "
      >
        <Minus className="h-4 w-4" />
      </motion.button>

      <span className="text-lg text-white font-semibold">{quantity}</span>

      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={handleAdd}
        className=" rounded-full p-2"
      >
        <Plus className="h-4 w-4" />
      </motion.button>
    </motion.div>
  );
}
