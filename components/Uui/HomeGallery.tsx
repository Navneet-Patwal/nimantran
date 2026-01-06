"use client";
import { motion } from "framer-motion";
import { Images } from "lucide-react";
import Image from "next/image";
export default function HomeGallery() {

      const images = [
    "/assets/guests/nimantran-guets.jpeg",
    "/assets/guests/raghav-juyal-at-nimantran.jpeg",
  
        "/assets/11.jpeg",
         
    "/assets/14.jpeg",
    "/assets/9.jpeg",
 "/assets/guests/raghav-juyal-in-urgam.jpeg",
    "/assets/16.jpeg",
     "/assets/15.jpeg",
    "/assets/20.jpeg",
  ];
    return (
        <section className="py-12 bg-muted/80">
            <div className="container mx-auto px-4">
                <Images className="mx-auto mb-4 w-8 h-8 text-primary" />
                <p className="text-3xl font-bold mb-8 text-header text-center">Gallery Glimpse</p>
                 <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="
        columns-2
        sm:columns-2
        md:columns-3
        lg:columns-4
        gap-3
        [column-fill:_balance]
      "
    >
      {images.map((src, i) => (
        <div
          key={i}
          className="
            mb-4
            break-inside-avoid
            relative
            overflow-hidden
            rounded-2xl
            group
          "
        >
          <Image
            src={src}
            alt={`Gallery image ${i + 1}`}
            width={800}
            height={1000}
            className="
              w-full
              h-auto
              object-cover
              transition-transform
              duration-500
              group-hover:scale-105
            "
          />

          {/* Optional subtle overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        </div>
      ))}
    </motion.div>
    <div className="pointer-events-none absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-muted/80 to-transparent" />
                </div>
                
        </section>
    );}