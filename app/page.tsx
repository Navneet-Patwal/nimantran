import { AboutSection } from "@/components/Uui/AboutSection";
import { CallToActionSection } from "@/components/Uui/CallToAction";
import { ContactSection } from "@/components/Uui/ContactSection";
import { DestinationsSection } from "@/components/Uui/DestinationSection";
import { Header } from "@/components/Uui/Header";
import { WhyChooseSection } from "@/components/Uui/WhyChooseUs";
import { Mail, PhoneCall } from "lucide-react";
import { Herosection } from "../components/Uui/Herosection";
import { Footer } from "@/components/Uui/Footer";

export default function Home() {
  return (
    <div>
      <div className="flex bg-header md:-mx-20 lg:-mx-20 text-white justify-between p-4">
                <h1 className="flex justify-between max-w-7xl items-center">
                  <PhoneCall className="w-5 h-5 mx-2"/>
                  +91 81269 78639 |
                   <Mail className="w-5 h-5 mx-2"/>
                   nimantran@gmail.com
                  </h1>
              </div>
   <Header/>
   <Herosection/>
   <AboutSection/>
   <DestinationsSection/>
   <WhyChooseSection/>
   <CallToActionSection/>
   <ContactSection/>
   <Footer />
    </div>
  );
}
