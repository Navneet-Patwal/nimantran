"use client";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Calendar, Search, Play } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'framer-motion';


export const HeroSection = () => {
  return (
    <section className="relative min-h-[600px] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/hero-nature.jpg"
          alt="Beautiful nature landscape"
          className="w-full h-full object-cover"
          width={100}
          height={100}
        />
        {/* <div className="absolute inset-0 bg-gradient-to-r from-secondary/80 via-secondary/60 to-transparent" /> */}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          {/* Hero Content */}
          <div className="mb-12 animate-in fade-in slide-in-from-bottom-5 duration-700">
            <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
              Nimantran Homestay
            </p>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
              Enjoy the beautiful and romantic nature
            </h1>
            <div className="flex gap-4 items-center">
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
    className="rounded-full bg-primary hover:bg-primary/90 h-14 w-14 relative shadow-2xl flex items-center justify-center"
    size="icon"
  >
    <Play className="h-6 w-6 fill-white" />

    {/* Smooth pulsing ring */}
    <motion.div
      className="absolute inset-0 rounded-full border-2 border-primary"
      animate={{
        scale: [1, 1.5],
        opacity: [1, 0],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        repeatType: "mirror", // smooth loop (not abrupt)
        ease: "easeInOut", // gradual transition
      }}
    />
  </Button>
</motion.div>
            </div>
          </div>

          {/* Search Form */}
          <div className="bg-white rounded-2xl p-6 shadow-2xl animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200 mr-0">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Where are you going?"
                  className="pl-10 h-12 border-0 bg-muted/50"
                />
              </div>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Tour date"
                  className="pl-10 h-12 border-0 bg-muted/50"
                />
              </div>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Select>
                  <SelectTrigger className="pl-10 h-12 border-0 bg-muted/50">
                    <SelectValue placeholder="All categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="adventure">Adventure Tours</SelectItem>
                    <SelectItem value="cultural">Cultural Tours</SelectItem>
                    <SelectItem value="nature">Nature Tours</SelectItem>
                    <SelectItem value="luxury">Luxury Tours</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="h-12 bg-primary hover:bg-primary/90 text-white font-semibold">
                <Search className="mr-2 h-5 w-5" />
                SEARCH
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};