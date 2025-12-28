import type { Metadata } from "next";
import "./globals.css";
import FloatingWhatsAppButton from "@/components/Uui/WhatsappButton";
import { Header } from "@/components/Uui/Header";
import { ContactHeader } from "@/components/Uui/ContactHeader";
import { Footer } from "@/components/Uui/Footer";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { AuthProvider } from "@/context/AuthProvider";
import { Toaster } from "sonner";



export const metadata: Metadata = {
  title: "Nimantran Homestay Urgam | Near Kalpeshwar Mahadev Temple | Joshimath | Chamoli| Uttarakhand",
  description: "Nimantran Homestay in Urgam Valley, Chamoli (Uttarakhand) offers a cozy mountain stay surrounded by apple orchards, pine forests, and breathtaking views of the Garhwal Himalayas. Located near the sacred Kalpeshwar Temple, one of the Panch Kedars, our homestay blends traditional Himalayan hospitality with modern comfort. Enjoy organic local food, peaceful village walks, and the serenity of nature away from the city rush — your perfect base for exploring Joshimath, Helang, and Badrinath",
   openGraph: {
    title: "Nimantran Homestay Urgam | Near Kalpeshwar Mahadev Temple | Joshimath |Chamoli | Uttarakhand",
    description:
      "Your peaceful retreat in the Himalayas and Urgam Valley. Comfortable stay, local food, and scenic views.",
    url: "https://nimantranhomestayurgam.com",
    siteName: "Nimantran Homestay Urgam",
    images: [
      {
        url: "",
        width: 1200,
        height: 630,
        alt: "Nimantran Homestay Urgam view",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  icons: {
    icon: "/favicon.png",
  },
};





export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased ` }
      >
        <Toaster richColors position="top-right"/>
        <AuthProvider>
        <CartProvider>
          <WishlistProvider>
             <ContactHeader/>
        <Header/>
         
        {children}

        <FloatingWhatsAppButton/>
         <Footer />
          </WishlistProvider>
        </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
