import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { CheckCircle2 } from 'lucide-react';
import Image from 'next/image';


export const WhyChooseSection = () => {
  const reasons = [
    {
      title: 'Leading travel agency in Urgam',
      content: 'With over 30 years of experience, we have established ourselves as the premier choice for travelers seeking authentic and memorable experiences in Moliva.',
    },
    {
      title: 'Years of experience in tour operations',
      content: 'Our team consists of seasoned professionals who have been organizing successful tours for decades, ensuring smooth and enjoyable trips for all our clients.',
    },
    {
      title: 'Flexible tour packages and bookings',
      content: 'We understand that every traveler is unique. That\'s why we offer customizable tour packages that can be tailored to your specific preferences and schedule.',
    },
    {
      title: 'Best prices with attractive Offers',
      content: 'Enjoy competitive pricing without compromising on quality. We regularly offer special deals and packages to make your dream vacation more affordable.',
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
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
                <div className="text-sm text-muted-foreground mb-3">2394 reviews</div>
                <Badge className="bg-primary text-white mb-3">Excellent</Badge>
                <div className="text-sm font-semibold text-header">Tripadvisor</div>
              </div>

              {/* Years Badge */}
              <div className="absolute bottom-8 left-8 bg-primary rounded-2xl p-8 text-white text-center shadow-xl">
                <div className="text-6xl font-bold mb-2">+30</div>
                <div className="text-sm font-semibold uppercase">Years of<br />Experience</div>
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
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                      <span>{reason.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pl-8">
                    {reason.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <Button className="bg-primary hover:bg-primary/90 text-white px-8 h-12 rounded-full">
              VIEW TOURS <span className="ml-2">→</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};