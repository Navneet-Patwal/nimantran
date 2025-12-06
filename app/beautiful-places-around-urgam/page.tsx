"use client";

import dynamic from "next/dynamic";
import { destinations } from "@/data/destination";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { LoaderPinwheel, MapPin, Mountain, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DestinationsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState<any>(null);

  const MapComponent = useMemo(
    () =>
      dynamic(() => import("@/components/Uui/MapComponent"), {
        ssr: false,
        loading: () => (
          <section className="flex flex-col items-center justify-center min-h-[400px]">
            <LoaderPinwheel className="h-20 w-20 text-header animate-spin" />
            <p className="mt-4 text-lg text-header/80">
              Loading Map Please Wait...
            </p>
          </section>
        ),
      }),
    []
  );

  return (
    <main>
      {/* Title */}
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
          Explore Urgam Valley — temples, treks, villages and more. Click to
          discover each destination.
        </motion.p>
      </section>

      {/* Map */}
      <MapComponent destinations={destinations} />

      {/* Destination Grid */}
      <section className="bg-background">
        <div className="max-w-3xl mx-auto text-center mb-12 px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-header leading-tight">
            Love Cards? Here’s the List
          </h2>
          <p className="text-muted-foreground mt-3 text-lg">
            Hand-picked destinations across the Himalayas — aesthetic, scenic,
            unforgettable.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 md:lg:gap-8 gap-2 px-4 py-2  md:lg:px-12">
          {destinations.map((d, i) => (
            <motion.div
              key={d.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="relative group h-[300px] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer"
              onClick={() => {
                setModalData(d);
                setModalOpen(true);
              }}
            >
              <Image
                src={d.image}
                alt={d.name}
                width={500}
                height={500}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Title on hover */}
              <div className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                <h3 className="text-white font-semibold text-xl drop-shadow-md">
                  {d.name}
                </h3>
                <p className="text-white/90 text-sm mt-1 mb-3 line-clamp-2 drop-shadow-md leading-relaxed">
                  {d.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {modalOpen && modalData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-[999] px-4"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white/90 backdrop-blur-xl max-w-lg w-full rounded-2xl shadow-2xl overflow-hidden"
            >
              {/* Header Image */}
              <div className="relative h-56 w-full">
                <Image
                  src={modalData.image}
                  alt={modalData.name}
                  fill
                  className="object-cover"
                />

                <Button
                  className="absolute top-4 text-white right-4 bg-header p-2 rounded-full shadow hover:bg-header transition"
                  onClick={() => setModalOpen(false)}
                >
                  <X className="w-5 h-5" />
                </Button>

                <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-black/70 to-transparent">
                  <h2 className="text-white text-3xl font-bold drop-shadow-lg">
                    {modalData.name}
                  </h2>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  {modalData.description}
                </p>

                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-5 h-5" />
                  <span className="text-sm">{modalData.location}</span>
                </div>

                <div className="flex items-center gap-2 text-gray-600">
                  <Mountain className="w-5 h-5" />
                  <span className="text-sm">{modalData.type}</span>
                </div>

                
                <Button
                  className="w-full bg-black text-white py-3 rounded-xl font-medium bg-header transition mt-4"
                  onClick={() => window.open(modalData.googleMap, "_blank")}
                >
                  View on Google Maps
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
     
    </main>
  );
}
