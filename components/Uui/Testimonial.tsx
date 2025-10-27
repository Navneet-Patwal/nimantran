"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "../ui/button";
import Image from "next/image";

type Testimonial = {
  name: string;
  location: string;
  image: string;
  message: string;
  date: string;
  rating: number;
};

const testimonials: Testimonial[] = [
  {
    name: "Arun",
    location: "Delhi, India",
    image: "/icons/facebook-48.svg",
    message:
      "Our trip to Urgam was amazing! Nimantran Homestay organized everything perfectly, from the hotels to the sightseeing spots. I was very impressed and will definitely return!",
    date: "Jun 25 24",
    rating: 4.5,
  },
  {
    name: "Emily Smith",
    location: "Chicago, USA",
    image: "/icons/instagram-48.svg",
    message:
      "We had an unforgettable vacation in Urgam thanks to the excellent service of Nimantran Homestay Urgam. The itinerary was well-arranged, and the support team was very helpful. Best trip ever!",
    date: "Jun 28 24",
    rating: 4.5,
  },
  {
    name: "Bharat",
    location: "Mumbai, Maharashtra",
    image: "/icons/youtube-48.svg",
    message:
      "Urgam valley is a perfect destination, and Nimantran Homestay made our trip flawless. From booking to sightseeing activities, everything was wonderful. I am very satisfied!",
    date: "Jun 28 24",
    rating: 4.5,
  },
];

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="relative w-full max-w-7xl px-4 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
        <div>
          <p className="text-green-600 font-semibold uppercase text-sm">
            Genuine Reviews
          </p>
          <h2 className="text-4xl font-bold text-header">
            Tourists talk about us
          </h2>
        </div>
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <p className="text-gray-700">
            <span className="font-bold text-xl">+95K</span> Tour bookings
          </p>
          <p className="flex items-center gap-1 text-gray-700">
            <span className="font-bold text-xl">4.9</span>
            <Star className="h-5 w-5 text-gold fill-gold" />
            <span className="text-sm text-gray-500">(+85K reviews)</span>
          </p>
        </div>
      </div>

      {/* Carousel */}
      <div className="relative flex items-center">
        <Button
          variant="secondary"
          onClick={prev}
          className="absolute left-0 z-10  text-white rounded-full border border-gray-300 bg-header p-2 shadow hover:bg-gray-100 hover:text-black"
        >
          <ChevronLeft />
        </Button>

        <div className="mx-auto w-full overflow-hidden">
          <div className="flex justify-center gap-6">
            <AnimatePresence mode="wait">
              {testimonials.slice(index, index + 3).map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.4 }}
                  className="w-[320px] bg-gray-200 p-6 rounded-2xl shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <Image
                      src={t.image}
                      alt={t.name}
                      height={12}
                      width={12}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900">{t.name}</h4>
                      <p className="text-sm text-gray-500">{t.location}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 italic mb-4">{t.message}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${
                            i < Math.floor(t.rating)
                              ? "fill-gold text-gold"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {t.date}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <Button
          variant="secondary"
          onClick={next}
          className="absolute right-0 z-10  text-white rounded-full border border-gray-300 bg-header p-2 shadow hover:bg-gray-100 hover:text-black"
        >
          <ChevronRight />
        </Button>
      </div>

      {/* Dots */}
      <div className="mt-6 flex justify-center gap-2">
        {testimonials.map((_, i) => (
          <div
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 w-6 rounded-full cursor-pointer transition-all ${
              i === index ? "bg-primary" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}