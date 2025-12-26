import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-header text-white overflow-hidden">
      {/* Optional Background Image */}
      {/* <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618661057370-7cf87dfad271?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074')" }}
      /> */}
      <div className="absolute inset-0 bg-transparent bg-center opacity-20"/>
      {/* Overlay to keep text readable */}
      <div className="absolute inset-0 bg-header/20" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {/* Grid Layout */}
        <div className="grid gap-12 md:grid-cols-3 text-center md:text-left">
          {/* Logo + About */}
          <div className="space-y-4">
            <div className="flex justify-center md:justify-start">
              <Image
                src="/logo.png"
                alt="Nimantran Homestay Logo"
                width={180}
                height={100}
                className="mx-auto md:mx-0"
              />
            </div>
            <p className="text-gray-200 text-sm leading-relaxed">
              Nimantran Homestay Urgam is your gateway to experiencing the serene beauty
              and rich culture of the Urgam Valley in Uttarakhand.
            </p>
            <span className="text-white text-sm">Follow us on</span>
            <div className="flex justify-center md:justify-start space-x-3 mt-4">
              <Link href="https://www.facebook.com/chauhan11complex" aria-label="Facebook">
                <Image src="/icons/facebook-48.svg" alt="Facebook" width={32} height={32} />
              </Link>
              <Link href="#" aria-label="Instagram">
                <Image src="/icons/instagram-48.svg" alt="Instagram" width={32} height={32} />
              </Link>
              <Link href="#" aria-label="YouTube">
                <Image src="/icons/youtube-48.svg" alt="YouTube" width={32} height={32} />
              </Link>
            </div>

          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-temple-gold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about-nimantran-homestay-urgam" className="hover:text-temple-gold transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/himalayan-products" className="hover:text-temple-gold transition">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-temple-gold transition">
                  Blogs
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-temple-gold transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-temple-gold">Get in Touch</h4>
            <div className="space-y-3">
              <div className="flex justify-center md:justify-start items-center space-x-3">
                <Mail className="h-5 w-5 text-temple-gold" />
                <span>nimantranhomestay@gmail.com</span>
              </div>
              <div className="flex justify-center md:justify-start items-center space-x-3">
                <Phone className="h-5 w-5 text-temple-gold" />
                <span>+91 81269 78639</span>
              </div>
              <div className="flex justify-center md:justify-start items-center space-x-3">
                <MapPin className="h-5 w-5 text-temple-gold" />
                <span>Urgam, Uttarakhand</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-300">
          <p>&copy; {currentYear} Nimantran Homestay Urgam. All Rights Reserved.</p>
          <div className="flex space-x-4 mt-3 md:mt-0">
            <Link href="#" className="hover:text-temple-gold">Privacy Policy</Link>
            <Link href="#" className="hover:text-temple-gold">Terms</Link>
            <Link href="#" className="hover:text-temple-gold">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

