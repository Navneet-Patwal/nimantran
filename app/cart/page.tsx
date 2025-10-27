"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products"; // make sure this points to your product data

export default function CartPage() {
  const { cart, removeFromCart } = useCart();

  // Filter items based on cart
  const items = products.filter((p) => cart.find((item) => item.id === p.id));

  if (!items.length)
    return (
      <section className="flex flex-col items-center justify-center py-24 text-center">
        <Image
          src="https://illustrations.popsy.co/violet/shopping-bag.svg"
          alt="Empty cart"
          width={220}
          height={220}
          className="opacity-80 mb-6"
        />
        <h2 className="text-2xl font-semibold mb-2 text-gray-700">
          Your cart is empty
        </h2>
        <p className="text-gray-500 mb-6">
          Looks like you haven’t added anything yet.
        </p>
        <Link href="/himalayan-products">
          <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl px-6 py-3">
            Browse Products
          </Button>
        </Link>
      </section>
    );

  // Calculate total
  const totalPrice = items.reduce((acc, product) => {
    const item = cart.find((i) => i.id === product.id);
    return acc + product.price * (item?.quantity || 1);
  }, 0);

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <motion.h1
        className="text-3xl font-bold text-center text-header mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Your Cart
      </motion.h1>

      {/* Product Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {items.map((product, index) => {
          const item = cart.find((i) => i.id === product.id);
          return (
            <motion.div
              key={product.id}
              className="relative bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition group"
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              {/* Remove button */}
              <motion.button
                onClick={() => removeFromCart(product.id!)}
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
                  className="w-full h-56 object-cover transition-transform group-hover:scale-105"
                />
              </Link>

              {/* Info */}
              <div className="p-5 text-center space-y-3">
                <h3 className="font-semibold text-lg">{product.name}</h3>
                <p className="text-emerald-700 font-bold text-lg">
                  ₹{product.price}
                </p>
                <p className="text-sm text-gray-500">
                  Quantity: {item?.quantity || 1}
                </p>
                <Link href={`/himalayan-products/${product.slug}`}>
                  <Button className="bg-primary text-white px-4 py-2 rounded-xl font-medium hover:bg-emerald-700 transition">
                    View Details
                  </Button>
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Summary Section */}
      <motion.div
        className="bg-white p-8 rounded-2xl shadow-lg max-w-xl mx-auto text-center border border-gray-100"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Order Summary
        </h2>
        <p className="text-gray-600 mb-6">
          You have <strong>{items.length}</strong> item
          {items.length > 1 ? "s" : ""} in your cart.
        </p>
        <div className="flex justify-between items-center text-lg font-semibold text-emerald-700 mb-6">
          <span>Total:</span>
          <span>₹{totalPrice.toLocaleString()}</span>
        </div>
        <Button className="bg-primary text-white px-8 py-3 rounded-xl text-lg font-medium hover:bg-primary/90 transition">
          Proceed to Checkout
        </Button>
      </motion.div>
    </section>
  );
}
