import { AboutSection } from "@/components/Uui/AboutSection";
import { CallToActionSection } from "@/components/Uui/CallToAction";
import { ContactSection } from "@/components/Uui/ContactSection";
import { DestinationsSection } from "@/components/Uui/DestinationSection";
import { WhyChooseSection } from "@/components/Uui/WhyChooseUs";
import { Herosection } from "../components/Uui/Herosection";
import TestimonialsCarousel from "@/components/Uui/Testimonial";
import LocationMap  from "@/components/Uui/LocationMap";

export default function Home() {
  return (
    <div>
   <Herosection/>
   <AboutSection/>
   <DestinationsSection/>
   <WhyChooseSection/>
   <CallToActionSection/>
   <TestimonialsCarousel/>
   <ContactSection/>
  <LocationMap/>
    </div>
  );
}
