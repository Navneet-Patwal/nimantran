'use client';
import { Button } from '@/components/ui/button';
import {  CalendarDays, Mail } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { BookingComponent } from './BookingComponent';

export const CallToActionSection = () => {
  const router = useRouter();
  return (
    <section className="relative py-24 bg-header">
      <div className="container mx-auto px-4 text-center">
        <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-4 animate-in fade-in slide-in-from-bottom-3 duration-500">
          START EXPLORING
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 animate-in fade-in slide-in-from-bottom-5 duration-700">
          Are you ready for your cozy stay in Nimantran?
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-bottom-7 duration-700 delay-200">
          {/* <Button 
          onClick={()=>{ router.push('homestay-booking')}}
            size="lg" 
            variant="secondary"
            className="bg-primary hover:bg-primary/60 text-white font-semibold px-2 py-3 h-auto rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <CalendarDays className="mr-1 h-5 w-5" />
            BOOK STAYS
          </Button> */}
          <BookingComponent/>
          <Button
          onClick={()=>{
            router.push("/#contact")
          }} 
            size="lg" 
            variant="outline"
            className="border-2 border-white bg-transparent text-white hover:bg-white hover:text font-semibold py-3 h-auto rounded-lg transition-all duration-300"
          >
            <Mail className=" h-5 w-5" />
            CONTACT US
          </Button>
        </div>
      </div>
    </section>
  );
};