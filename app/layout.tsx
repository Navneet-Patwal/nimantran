import type { Metadata } from "next";
import "./globals.css";
import { PhoneCall, Mail } from "lucide-react";
import FloatingWhatsAppButton from "@/components/Uui/WhatsappButton";
import { Header } from "@/components/Uui/Header";
import { ContactHeader } from "@/components/Uui/ContactHeader";



export const metadata: Metadata = {
  title: "Nimantran Homestay Urgam, Near Kalpeshwar Mahadev Temple, Uttarakhand",
  description: "Nimantran Homestay in Urgam Valley, Chamoli (Uttarakhand) offers a cozy mountain stay surrounded by apple orchards, pine forests, and breathtaking views of the Garhwal Himalayas. Located near the sacred Kalpeshwar Temple, one of the Panch Kedars, our homestay blends traditional Himalayan hospitality with modern comfort. Enjoy organic local food, peaceful village walks, and the serenity of nature away from the city rush — your perfect base for exploring Joshimath, Helang, and Badrinath",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased md:mx-20 lg:mx-20` }
      >
        <ContactHeader/>
        <Header/>
         
        {children}

        <FloatingWhatsAppButton/>
      </body>
    </html>
  );
}
