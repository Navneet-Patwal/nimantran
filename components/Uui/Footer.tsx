import {  Mail, MapPin, Phone, } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
export const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-header text-white md:-mx-20 lg:-mx-20 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          <div className="space-y-4">
            <div className="space-x-4">
                <Image src="/logo.png" alt="Nimantran Homestay Logo" width={200} height={120}  />
              <p className="text-background text-wrap">
                Nimantran Homestay Urgam is your gateway to experiencing the serene beauty and rich culture of the Urgam Valley in Uttarakhand.
            </p>
            </div>
            
            <div className="flex space-x-4">
              <Link href="#" aria-label="Facebook" className="text-amber-100 hover:text-temple-gold transition-colors">
                  <Image src="/icons/facebook-48.svg" alt="Facebook" width={48} height={48} />
                </Link>
                <Link href="#" aria-label="Instagram" className="text-amber-100 hover:text-temple-gold transition-colors">
                  <Image src="/icons/instagram-48.svg" alt="Instagram" width={48} height={48} />
                </Link>
                <Link href="#" aria-label="YouTube" className="text-amber-100 hover:text-temple-gold transition-colors">
                  <Image src="/icons/youtube-48.svg" alt="YouTube" width={48} height={48} />
                </Link>
            </div>
          </div>

          <div className='text-center flex flex-col items-center justify-center'>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="#about" className="text-background hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#projects" className="text-background hover:text-white transition-colors">Our Projects</Link></li>
              <li><Link href="#acheivements" className="text-background hover:text-white transition-colors">Acheviements</Link></li>
              <li><Link href="#contact" className="text-background hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div className='text-center flex flex-col items-center justify-center'>
            <h4 className="text-lg font-semibold mb-4">Get in Touch</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-green-500" />
                <span className="text-background">nimantranhomestay@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-green-500" />
                <span className="text-background">+91 94113 50151</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-green-500" />
                <span className="text-background">Urgam</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-background text-sm">
              &copy; {currentYear} Nimantran Homestay Urgam. All Rights Reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="#" className="text-background hover:text-white text-sm transition-colors">Privacy Policy</Link>
              <Link href="#" className="text-background hover:text-white text-sm transition-colors">Terms of Service</Link>
              <Link href="#" className="text-background hover:text-white text-sm transition-colors">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;