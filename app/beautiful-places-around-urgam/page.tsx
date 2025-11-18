"use client";

import dynamic from "next/dynamic";
import { destinations } from "@/data/destination";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { LoaderPinwheel } from "lucide-react";
import { useMemo } from "react";

export default function DestinationsPage() {
  const MapComponent = useMemo(
    () =>
      dynamic(() => import("@/components/Uui/MapComponent"), {
        ssr: false,
        loading: () => (
          <section className="flex flex-col items-center justify-center min-h-[400px]">
            <LoaderPinwheel className="h-20 w-20 text-header animate-spin" />
            <p className="mt-4 text-lg text-header/80">Loading Map Please Wait...</p>
          </section>
        ),
      }),
    []
  );

  return (
    <main>
      {/* Titles and intro text - always visible */}
      <section className="py-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl text-header font-bold mb-4"
        >
          Explore Destinations
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg max-w-2xl mx-auto"
        >
          Explore Urgam Valley — temples, treks, villages and more. Click a marker to discover each destination.
        </motion.p>
      </section>

      {/* Only the map waits for dynamic load */}
      <MapComponent destinations={destinations} />

      {/* Destination grid */}
      <section className="bg-background">
        <div className="max-w-3xl mx-auto text-center mb-12 px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-header leading-tight">
            Love Cards? Here’s the List
          </h2>
          <p className="text-muted-foreground mt-3 text-lg">
            Hand-picked destinations across the Himalayas — aesthetic, scenic, unforgettable.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 px-6 py-4 md:px-12">
          {destinations.map((d, i) => (
            <motion.div
              key={d.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="relative group h-[320px] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
            >
              <Image
                src={d.image}
                alt={d.name}
                width={500}
                height={500}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                <h3 className="text-white font-semibold text-xl drop-shadow-md">{d.name}</h3>
                <p className="text-white/90 text-sm mt-1 mb-3 line-clamp-2 drop-shadow-md leading-relaxed">{d.description}</p>
                <Link
                  href={`/destinations/${d.id}`}
                  className="bg-white/90 text-black font-medium px-4 py-2 rounded-md text-center hover:bg-white transition"
                >
                  View Details
                </Link>
              </div>
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
