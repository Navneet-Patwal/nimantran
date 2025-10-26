import type { Metadata } from "next";
import "./globals.css";
import { PhoneCall, Mail } from "lucide-react";
import FloatingWhatsAppButton from "@/components/ui/Uui/WhatsappButton";



export const metadata: Metadata = {
  title: "Nimantran Homestay Urgam",
  description: "",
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

        {children}

        <FloatingWhatsAppButton/>
      </body>
    </html>
  );
}
