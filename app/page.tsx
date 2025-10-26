import { AboutSection } from "@/components/ui/Uui/AboutSection";
import { CallToActionSection } from "@/components/ui/Uui/CallToAction";
import { ContactSection } from "@/components/ui/Uui/ContactSection";
import { DestinationsSection } from "@/components/ui/Uui/DestinationSection";
import { Header } from "@/components/ui/Uui/Header";
import { HeroSection } from "@/components/ui/Uui/HeroSection";
import { WhyChooseSection } from "@/components/ui/Uui/WhyChooseUs";
import { Mail, PhoneCall } from "lucide-react";

export default function Home() {
  return (
    <div>
      <div className="flex bg-[#0a3e59] text-white justify-between p-4">
        <h1 className="flex">
          <PhoneCall className="w-5 h-5"/>
          +91 95280 81299{" "}
           |
           {" "}
           <Mail className="w-5 h-5"/>
           nimantran@gmail.com
          </h1>
        
      </div>
   <Header/>
   <HeroSection/>
   <AboutSection/>
   <DestinationsSection/>
   <WhyChooseSection/>
   <CallToActionSection/>
   <ContactSection/>
    </div>
  );
}
