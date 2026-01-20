
import { AboutSection } from "@/components/Uui/AboutSection";
import { CallToActionSection } from "@/components/Uui/CallToAction";
import { ContactSection } from "@/components/Uui/ContactSection";
import { DestinationsSection } from "@/components/Uui/DestinationSection";
import { WhyChooseSection } from "@/components/Uui/WhyChooseUs";
import { Herosection } from "../components/Uui/Herosection";
import TestimonialsCarousel from "@/components/Uui/Testimonial";
import LocationMap  from "@/components/Uui/LocationMap";
import { BlogSection } from "@/components/Uui/BlogSection";
import HomeGallery from "@/components/Uui/HomeGallery";
import { BookingComponent } from "@/components/Uui/BookingComponent";



export default  function Home() {
  return (
    <main>
   <Herosection/>
   <AboutSection/>
   <DestinationsSection/>
   <WhyChooseSection/>
   <HomeGallery/>
   <CallToActionSection/>
   {/* <TestimonialsCarousel/> */}
   <ContactSection/>
   <LocationMap/>
   <BlogSection />
    </main>
  );
}
