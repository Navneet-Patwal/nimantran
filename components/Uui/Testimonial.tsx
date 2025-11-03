"use client";

import { useState, useEffect } from "react";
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
  const [visibleCount, setVisibleCount] = useState(3); // default for SSR

  // ✅ Detect screen size after mount (client-only)
  useEffect(() => {
    const updateVisibleCount = () => {
      setVisibleCount(window.innerWidth < 640 ? 1 : 3);
    };
    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const visibleTestimonials = testimonials
    .concat(testimonials) // ensures smooth looping
    .slice(index, index + visibleCount);

  return (
    <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 text-center md:text-left">
        <div>
          <p className="text-green-600 font-semibold uppercase text-sm">
            Genuine Reviews
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-header">
            Tourists talk about us
          </h2>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 mt-4 md:mt-0">
          <p className="text-gray-700 text-sm sm:text-base">
            <span className="font-bold text-lg sm:text-xl">+100</span> Stay bookings
          </p>
          <p className="flex items-center gap-1 text-gray-700 text-sm sm:text-base">
            <span className="font-bold text-lg sm:text-xl">4.9</span>
            <Star className="h-4 w-4 sm:h-5 sm:w-5 text-gold fill-gold" />
            <span className="text-xs sm:text-sm text-gray-500">(Guest reviews)</span>
          </p>
        </div>
      </div>

      {/* Carousel */}
      <div className="relative flex items-center">
        {/* Left Button */}
        <Button
        aria-label="left review carousel button"
          variant="secondary"
          onClick={prev}
          className="hidden sm:flex absolute left-0 z-10 text-white rounded-full border border-gray-300 bg-header p-2 shadow hover:bg-gray-100 hover:text-black"
        >
          <ChevronLeft />
        </Button>

        {/* Testimonials */}
        <div className="mx-auto w-full overflow-hidden">
          <div className="flex justify-center gap-4 sm:gap-6">
            <AnimatePresence mode="wait">
              {visibleTestimonials.map((t) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.4 }}
                  className="w-full sm:w-[300px] md:w-[320px] bg-gray-100 p-6 rounded-2xl shadow-md"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <Image
                      src={t.image}
                      alt={t.name}
                      height={48}
                      width={48}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900">{t.name}</h3>
                      <p className="text-sm text-gray-500">{t.location}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 italic mb-4 text-sm sm:text-base">
                    {t.message}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 sm:h-5 sm:w-5 ${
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

        {/* Right Button */}
        <Button
          aria-label="right review caraousel button"
          variant="secondary"
          onClick={next}
          className="hidden sm:flex absolute right-0 z-10 text-white rounded-full border border-gray-300 bg-header p-2 shadow hover:bg-gray-100 hover:text-black"
        >
          <ChevronRight />
        </Button>
      </div>

      {/* Mobile navigation arrows */}
      <div className="flex sm:hidden justify-center gap-6 mt-6">
        <Button
          variant="secondary"
          size="sm"
          onClick={prev}
          className="bg-primary text-white rounded-full h-10 w-10 flex items-center justify-center"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={next}
          className="bg-primary text-white rounded-full h-10 w-10 flex items-center justify-center"
        >
          <ChevronRight className="h-5 w-5" />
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
