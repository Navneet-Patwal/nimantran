"use client";
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useRouter } from 'next/navigation';
import { Award, BadgeIndianRupee, CalendarSync, CheckCircle2, CircleCheckBig } from 'lucide-react';
import Image from 'next/image';


export const AboutSection = () => {
  const router = useRouter();
  const features = [
   {
    icon: <CircleCheckBig className="h-6 w-6 text-primary flex-shrink-0" />,
    title: 'Authentic Urgam Valley travel experiences',
    description:
      'Immerse yourself in the natural beauty and local culture of Urgam Valley with guided homestay adventures and treks.',
  },
  {
    icon: <CalendarSync className="h-6 w-6 text-primary flex-shrink-0" />,
    title: 'Flexible itinerary options for every traveler',
    description:
      'Customize your trip duration, routes, and nearby destinations like Kalpeshwar and Joshimath to suit your schedule.',
  },
  {
    icon: <BadgeIndianRupee className="h-6 w-6 text-primary flex-shrink-0" />,
    title: 'Affordable and transparent pricing',
    description:
      'Enjoy competitive rates with no hidden costs — perfect for solo travelers, couples, and family stays in the Himalayas.',
  },
  {
    icon: <Award className="h-6 w-6 text-primary flex-shrink-0" />,
    title: 'Trusted by travelers across Uttarakhand',
    description:
      'Our local team and consistent 5-star reviews make us one of the most reputable homestay experiences in Urgam Valley.',
  },
  ];


  return (
    <section id="about-section" className="py-20  bg-muted/30">
      <div className="container mx-auto px-4  md:lg:px-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative animate-in fade-in slide-in-from-left-5 duration-700">
            {/* <div className="absolute -left-8 top-1/2 -translate-y-1/2 text-primary font-bold text-sm writing-mode-vertical hidden lg:block">
              SINCE 1993 - 31 YEARS OF EXPERIENCE
            </div> */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/assets/nimantran-homestay-urgam.webp"
                alt="Nimantran Homestay Urgam"
                width={400}
                height={500}
                className="w-full h-[500px] object-cover"
              />
              {/* Tripadvisor Badge */}
              <div className="absolute top-8 right-8 bg-white rounded-2xl p-4 shadow-xl text-center">
                <div className="text-4xl font-bold text-header mb-1">4.9</div>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
                <div className="text-sm text-muted-foreground mb-2">Early reviews</div>
                <Badge className="bg-primary text-white">Excellent</Badge>
                <div className="mt-2  text-xs font-semibold bg-header text-secondary"></div>
              </div>
              {/* Years Badge */}
              <div className="absolute bottom-8 left-8 bg-primary rounded-2xl p-6 text-white text-center shadow-xl">
                <div className="text-5xl font-bold mb-2">+15</div>
                <div className="text-sm font-semibold uppercase">Months of<br />Experience</div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="animate-in fade-in slide-in-from-right-5 duration-700">
            <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
              ABOUT US
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-header mb-6">
             Nimantran Homestay Urgam
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
             Nimantran Homestay Urgam offers unique and memorable tours, providing rich experiences in
              the beautiful himalayas. With a professional and dedicated team, we are
              committed to bringing you wonderful, safe, and exciting journeys, helping you explore
              the beauty of the himalayas.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 animate-in fade-in duration-500"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {feature.icon}
                  <span className="text-foreground font-medium">{feature.title}</span>
                </div>
              ))}
            </div>

            <Button onClick={() => {
              router.push('/about-nimantran-homestay-urgam');
            }} className="bg-primary hover:bg-primary/90 text-white px-8 h-12 rounded-full">
              READ MORE <span className="ml-2">→</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};