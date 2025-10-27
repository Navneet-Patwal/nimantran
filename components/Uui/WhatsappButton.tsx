"use client";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Image from "next/image";

export default function FloatingWhatsAppButton() {
  const phoneNumber = "8126978639"; // Replace with your WhatsApp number
  const message = encodeURIComponent(
    "Hello! I found your homestay and want to book a stay. Can you help me with more details?"
  );

  const handleClick = () => {
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappURL, "_blank");
  };

  return (
    <motion.button
      onClick={handleClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all hover:shadow-xl"
      aria-label="Chat on WhatsApp"
    >
      <Image src="/icons/whatsapp.svg" alt="WhatsApp" width={40} height={40} />
    </motion.button>
  );
}