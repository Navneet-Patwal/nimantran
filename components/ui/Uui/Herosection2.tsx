"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
} from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
export const Homesection2 = () => {
  return (
    <>
      <section className="relative min-h-[600px] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="../../assets/hero-nature.jpg"
            alt="Beautiful nature landscape"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left Side - Hero Content */}
            <div className="animate-in mx-auto fade-in slide-in-from-bottom-5 duration-700">
              <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
                Nimantran Homestay Urgam
              </p>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
                Enjoy the beautiful and adventurous Himalayas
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

              {/* Navigation Arrows */}
              <div className="flex gap-4 items-center">
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-white hover:text-white hover:bg-white/20"
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>
                <div className="h-px w-16 bg-white/50" />
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-white hover:text-white hover:bg-white/20"
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
              </div>
            </div>

            {/* Right Side - Search Form */}
            <div className="animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200 lg:ml-auto">
              <div className="bg-white rounded-2xl p-6 shadow-2xl max-w-lg">
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative col-span-2 lg:col-span-1">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      placeholder="Where are you going?"
                      className="pl-10 h-12 border-0 bg-muted/50"
                    />
                  </div>
                  <div className="relative col-span-2 lg:col-span-1">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      placeholder="Tour date"
                      className="pl-10 h-12 border-0 bg-muted/50"
                    />
                  </div>
                  <div className="relative col-span-2 lg:col-span-1">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Select>
                      <SelectTrigger className="pl-10 h-12 border-0 bg-muted/50">
                        <SelectValue placeholder="All categories" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="adventure">
                          Adventure Tours
                        </SelectItem>
                        <SelectItem value="cultural">Cultural Tours</SelectItem>
                        <SelectItem value="nature">Nature Tours</SelectItem>
                        <SelectItem value="luxury">Luxury Tours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="h-12 bg-primary hover:bg-primary/90 text-white font-semibold col-span-2 lg:col-span-1">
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
          <div className="w-2 h-2 rounded-full bg-primary" />
          <div className="w-2 h-2 rounded-full bg-white/50" />
          <div className="w-2 h-2 rounded-full bg-white/50" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-background py-12">
        <div className="container mx-auto  px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center text-center">
            <div className="flex justify-center items-center">
              <div className="text-4xl font-bold text-foreground mr-2 mb-2">
                +250
              </div>
              <div>
                <p className="text-muted-foreground text-left">Attractive tours</p>
                <p className="text-muted-foreground text-left">around Moliva</p>
              </div>
            </div>
            <div className="flex">
              <div className="text-4xl font-bold text-foreground mb-2 mr-2">
                +1.1M
              </div>
              <div>
                <p className="text-muted-foreground text-left">Clients from</p>
                <p className="text-muted-foreground text-left">around the world</p>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mr-2 mb-2">
                <div className="text-4xl font-bold text-foreground">4.9</div>
                <div>
                    <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-muted-foreground text-left">On Tripadvisor</p>
                </div>
              </div>
              
            </div>
            <div className="flex">
              <div className="text-4xl font-bold text-foreground mr-2 mb-2">
                +98%
              </div>
              <div>
                <p className="text-muted-foreground text-left">Our clients</p>
                <p className="text-muted-foreground text-left">are satisfied</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
