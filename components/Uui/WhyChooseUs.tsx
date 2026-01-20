import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Armchair, HandPlatter, Sprout, Tent } from 'lucide-react';
import Image from 'next/image';


export const WhyChooseSection = () => {
  const reasons = [
  {
    title: "Authentic Himalayan Homestay Experience",
    icon: <Armchair className="w-5 h-5 text-primary" />,
    content:
      "Stay with a local family in Urgam Valley and experience true Himalayan hospitality. Enjoy home-cooked meals, peaceful mountain views, and the warmth of a traditional village lifestyle.",
  },
  {
    title: "Run by Locals — Feel at Home, Not at a Hotel",
    icon: <HandPlatter className="w-5 h-5 text-primary" />,
    content:
      "Nimantran Homestay is owned and managed by locals who treat every guest like family. Discover hidden trails, local traditions, and stories that only the people of Urgam can share.",
  },
  {
    title: "Eco-Friendly & Sustainable Stay",
    icon: <Sprout className="w-5 h-5 text-primary" />,
    content:
      "We care deeply about the mountains we call home. Our homestay follows sustainable practices — organic food from our garden, zero-plastic policy, and minimal environmental footprint.",
  },
  {
    title: "Perfect for Trekkers, Nature Lovers, and Peace Seekers",
    icon: <Tent className="w-5 h-5 text-primary" />,
    content:
      "Whether you’re trekking to Kalpeshwar Temple or just escaping city noise, Nimantran Homestay is your ideal base in the Himalayas — serene, scenic, and soulful.",
  },
];

  return (
    <section className="py-20  bg-muted/30">
      <div className="md:mx-20 px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative animate-in fade-in slide-in-from-left-5 duration-700">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1656725620852-25d04327e296?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"
                alt="Why choose us"
                height={600}
                width={400}
                className="w-full h-[600px] object-cover"
              />
              {/* <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent" /> */}
              
              {/* Tripadvisor Rating */}
              <div className="absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-6 shadow-xl text-center">
                <div className="text-5xl font-bold text-header mb-2">4.9</div>
                <div className="flex gap-1 mb-3 justify-center">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                <div className="text-sm text-muted-foreground mb-3">Early reviews</div>
                <Badge className="bg-primary text-white mb-3">Excellent</Badge>
                <div className="text-sm font-semibold text-header"></div>
              </div>

              {/* Years Badge */}
              <div className="absolute bottom-8 left-8 bg-primary rounded-2xl p-8 text-white text-center shadow-xl">
                <div className="text-6xl font-bold mb-2">+15</div>
                <div className="text-sm font-semibold uppercase">Months of<br />Experience</div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="animate-in fade-in slide-in-from-right-5 duration-700">
            <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-4">
              GREAT EXPERIENCE
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-header mb-6">
              Why choose us
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              We are a leading cozy stay in Urgam with many years of experience, highly rated
              and appreciated by tourists.
            </p>

            {/* Accordion */}
            <Accordion type="single" collapsible className="mb-8">
              {reasons.map((reason, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-b">
                  <AccordionTrigger className="text-left font-semibold hover:text-primary py-4">
                    <div className="flex items-center gap-3">
                      {reason.icon}
                      <span>{reason.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pl-8">
                    {reason.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            {/* view stays button */}

            {/* <Button className="bg-primary hover:bg-primary/90 text-white px-8 h-12 rounded-full">
              VIEW STAYS <span className="ml-2">→</span>
            </Button> */}
          </div>
        </div>
      </div>
    </section>
  );
};