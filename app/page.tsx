import { AboutSection } from "@/components/Uui/AboutSection";
import { CallToActionSection } from "@/components/Uui/CallToAction";
import { ContactSection } from "@/components/Uui/ContactSection";
import { DestinationsSection } from "@/components/Uui/DestinationSection";
import { Header } from "@/components/Uui/Header";
import { WhyChooseSection } from "@/components/Uui/WhyChooseUs";
import { Mail, PhoneCall } from "lucide-react";
import { Herosection } from "../components/Uui/Herosection";
import { Footer } from "@/components/Uui/Footer";
import TestimonialsCarousel from "@/components/Uui/Testimonial";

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
   <Footer />
    </div>
  );
}
