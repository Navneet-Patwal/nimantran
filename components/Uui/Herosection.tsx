"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import  Autoplay  from "embla-carousel-autoplay"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MapPin,
  Calendar,
  Search,
  Play,
  Star,
  ChevronLeft,
  ChevronRight,
  CalendarPlus,
  CalendarMinus,
} from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Carousel, CarouselContent } from "../ui/carousel";
export const Herosection = () => {

const images = [
  "https://images.unsplash.com/photo-1664372912621-af0cbd59bd5c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
  "https://images.unsplash.com/photo-1630815751135-96cea6af1824?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
  "https://images.unsplash.com/photo-1618661057370-7cf87dfad271?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074",
]; // Add your background images here

const alts = [
  "Nature Landscape Urgam",
  "Mountain View Urgam",
  "Himalayas Urgam",
]

const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);


  const next = () => {
    setPrevIndex(index);
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prev = () => {
    setPrevIndex(index);
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

   useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);


  return (
    <>
      <section className="relative min-h-[600px] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0  max-h-screen overflow-hidden">
          {/* <Carousel
      //     plugins={
      //       [
      //   Autoplay({
      //     delay: 2500,
      //   }),
      // ]
      //     }
          opts={{
        align: "start",
        loop: true,
        
      }}
      className=""
          >
            <CarouselContent>
             {bgImages.map((src, index) => (
                  <img
            src={src}
            alt="Beautiful nature landscape"
            className="w-full  h-full object-cover"
          />
             )) }
            </CarouselContent>
          </Carousel> */}
          <AnimatePresence mode="wait">
            <motion.img
              key={`prev-${prevIndex}`}
              src={images[prevIndex]}
              alt={`${alts[prevIndex]}`}
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Current image (fade in) */}
            <motion.img
              key={`current-${index}`}
              src={images[index]}
              alt={`${alts[index]}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left Side - Hero Content */}
            <div className="animate-in mx-auto fade-in slide-in-from-bottom-5 duration-700">
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
                Enjoy the beautiful Urgam Valley & Himalayas
              </h1>
              <div className="flex gap-4 items-center mb-12">
                <Button
                  size="lg"
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-black transition-all duration-300 rounded-full px-8"
                >
                  EXPLORE <span className="ml-2">→</span>
                </Button>
                <motion.div
                  className="z-40"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 1, duration: 0.6, ease: "easeOut" }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    aria-label="Play Urgam Valley Video"
                    onClick={() => setShowVideo(true)}
                    className="rounded-full bg-primary hover:bg-primary/90 h-14 w-14 relative shadow-2xl flex items-center justify-center"
                    size="icon"
                  >
                    <Play className="h-6 w-6 fill-white" />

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
                  </Button>
                </motion.div>
              </div>

              {/* Navigation Arrows */}
              <div className="hidden sm:flex gap-4 items-center">
                <Button
                  onClick={prev}
                  size="icon"
                  variant="ghost"
                  className="text-white hover:text-white hover:bg-white/20"
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>
                <div className="h-px w-16 bg-white/50" />
                <Button
                  onClick={next}
                  size="icon"
                  variant="ghost"
                  className="text-white hover:text-white hover:bg-white/20"
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
              </div>
            </div>

            {/* Right Side - Search Form */}
            <div className="animate-in fade-in slide-in-from-bottom-5 duration-300 delay-200 lg:ml-auto lg:self-end lg:translate-y-12">
              <div className="bg-muted rounded-2xl p-6 shadow-2xl max-w-lg">
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative col-span-2 lg:col-span-1">
                    <CalendarPlus className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                     type="date"
                      placeholder="Check-In Date"
                      className="pl-10 h-12 border-0 bg-white"
                    />
                  </div>
                  <div className="relative col-span-2 lg:col-span-1">
                    <CalendarMinus className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                    type="date"
                      placeholder="Check-Out Date"
                      className="pl-10 h-12 border-0 bg-white"
                    />
                  </div>
                  {/* <div className="relative col-span-2 lg:col-span-1">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Select>
                      <SelectTrigger className="pl-10 h-12 border-0 bg-white">
                        <SelectValue placeholder="All categories" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="adventure">
                        </SelectItem>
                        <SelectItem value="cultural"></SelectItem>
                        <SelectItem value="nature"></SelectItem>
                        <SelectItem value="luxury"></SelectItem>
                      </SelectContent>
                    </Select>
                  </div> */}
                  <Button className="h-12 w-full bg-primary hover:bg-primary/90 text-white font-semibold col-span-2 lg:col-span-1">
                    <Search className="mr-2 h-5 w-5" />
                    SEARCH
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator Dots */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-10">
          <div
            onClick={() => setIndex(0)}
            className={`
              w-3 h-3 rounded-full transition-all duration-300
              ${index === 0 ? "bg-primary" : "bg-white/50"}
            `}
          />
          <div
            onClick={() => setIndex(1)}
            className={`
              w-3 h-3 rounded-full transition-all duration-300
              ${index === 1 ? "bg-primary" : "bg-white/50"}
            `}
          />
          <div
            onClick={() => setIndex(2)}
            className={`
              w-3 h-3 rounded-full transition-all duration-300
              ${index === 2 ? "bg-primary" : "bg-white/50"}
            `}
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-background py-12">
  <div className="container mx-auto px-4">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center text-center">
      
      {/* Guests Hosted */}
      <div className="flex flex-col md:flex-row justify-center items-center">
        <div className="text-4xl font-bold text-foreground mr-2 mb-2">
          +25
        </div>
        <div>
          <p className="text-muted-foreground text-left">Happy guests</p>
          <p className="text-muted-foreground text-left">in our first months</p>
        </div>
      </div>

      {/* Local Experience */}
      <div className="flex flex-col md:flex-row justify-center items-center">
        <div className="text-4xl font-bold text-foreground mr-2 mb-2">
          100%
        </div>
        <div>
          <p className="text-muted-foreground text-left">Locally hosted</p>
          <p className="text-muted-foreground text-left">authentic stays</p>
        </div>
      </div>

      {/* Guest Reviews */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-2 mr-2 mb-2">
        <div className="text-4xl font-bold text-foreground">4.9</div>
        <div>
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-gold text-gold" />
            ))}
          </div>
          <p className="text-muted-foreground text-left">Guest rating</p>
          <p className="text-muted-foreground text-left">based on early stays</p>
        </div>
      </div>

      {/* Vision / Future */}
      <div className="flex flex-col md:flex-row justify-center items-center">
        <div className="text-4xl font-bold text-foreground mr-2 mb-2">
          +3
        </div>
        <div>
          <p className="text-muted-foreground text-left">New experiences</p>
          <p className="text-muted-foreground text-left">coming soon in 2025</p>
        </div>
      </div>
    </div>
  </div>
  {/* Fullscreen video overlay */}
{showVideo && (
  <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center">
  <div className="relative w-full max-w-5xl aspect-video mx-4 rounded-2xl overflow-hidden shadow-2xl">
    {/* YouTube video */}
    <iframe
      className="w-full h-full"
      src="https://www.youtube.com/embed/kFI2Aiaa6WY?autoplay=1&mute=1&controls=0&rel=0&loop=1&playlist=kFI2Aiaa6WY"
      title="Urgam Valley Cinematic"
      allow="autoplay; encrypted-media"
      allowFullScreen
    ></iframe>

    {/* Close button */}
    <button
      aria-label="video closing button"
      onClick={() => setShowVideo(false)}
      className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white rounded-full w-10 h-10 flex items-center justify-center text-2xl font-bold transition-all"
    >
      ×
    </button>
  </div>
</div>


)}

</section>
    </>
  );
};
