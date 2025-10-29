import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MapPin, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from 'next/image';


export const DestinationsSection = () => {
  const destinations = [
    { name: 'Kalpeshwar', tours: 176, image: "https://images.unsplash.com/photo-1603643533507-b6ca915b6e2b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=735" },
    { name: 'Bansi Narayan', tours: 127, image: "https://images.unsplash.com/photo-1685208509027-f81d05e41cdf?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687" },
    { name: 'Fyuli Narayan', tours: 210, image: "https://plus.unsplash.com/premium_photo-1661963658751-20d8722883b4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687" },
    { name: 'Urgam Valley', tours: 155, image: "https://images.unsplash.com/photo-1598527901414-3e9d8ecec353?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=735" },
    { name: 'Kalpeshwar', tours: 176, image: "https://images.unsplash.com/photo-1517021897933-0e0319cfbc28?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=786" },
    { name: 'Bansi Narayan', tours: 127, image: "https://images.unsplash.com/photo-1474140214938-f0295cf3d18e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687" },
    { name: 'Fyuli Narayan', tours: 210, image: "https://plus.unsplash.com/premium_photo-1692660491259-5b05d6d91304?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687" },
    { name: 'Urgam Valley', tours: 155, image: "https://plus.unsplash.com/premium_photo-1669741909423-80af85d64064?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=688" },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 md:lg:px-20">
        {/* Header */}
        <div className="flex justify-between items-end mb-12">
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-2">
              MANY TOURISTS VISIT
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-header">
              Top destinations
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-3xl font-bold text-header">+10</span>
              <p className="text-muted-foreground text-sm">Attractive destinations</p>
            </div>
            <div className="hidden sm:block flex gap-2">
              <Button
                size="icon"
                variant="outline"
                className="rounded-full bg-header text-white border-0 hover:bg-secondary/90"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                size="icon"
                variant="outline"
                className="rounded-full bg-header text-white border-0 hover:bg-secondary/90"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Destinations Grid */}
        
          <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full"
    >
          <CarouselContent>
            {destinations.map((destination, index) => (
            <CarouselItem key={index} className="md:basis-1/4 lg:basis-1/4 sm:basis-1/1">
              <Card
              key={index}
              className="group relative overflow-hidden rounded-4xl border-0 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer animate-in fade-in duration-700"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-[400px] overflow-hidden">
                <Image
                  src={destination.image}
                  alt={destination.name}
                  width={100}
                  height={200}
                  className="w-full h-full object-cover rounded-xl transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute  rounded-xl h-full inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-3xl font-bold mb-2">{destination.name}</h3>
                  <p className="text-white/90">{destination.tours} tours</p>
                </div>

                {/* Location Icon */}
                <Button
                  size="icon"
                  className="absolute bottom-6 right-6 rounded-full bg-primary hover:bg-primary/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <MapPin className="h-5 w-5" />
                </Button>
              </div>
            </Card>
            </CarouselItem>
          ))}
          </CarouselContent>
          </Carousel>
        

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button
            variant="link"
            className="text-primary hover:text-primary/80 font-semibold"
          >
            View all destinations <span className="ml-2"><ArrowRight /></span>
          </Button>
        </div>
      </div>
    </section>
  );
};