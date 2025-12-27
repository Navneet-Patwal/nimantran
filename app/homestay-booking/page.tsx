"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { CalendarIcon, Users, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function BookingForm () {
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState(2);
  const [room, setRoom] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkIn || !checkOut || !room || !name || !email || !phone) {
      toast.error("Please fill in all required fields");
      return;
    }
    toast.success("Booking request submitted! We'll contact you shortly.");
  };

  return (
    <section id="booking" className="py-24 bg-primary relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-gold rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-gold font-sans text-sm font-semibold uppercase tracking-wider">
            Reserve Your Stay
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary-foreground mt-3 mb-4">
            Book Your Mountain Escape
          </h2>
          <p className="text-primary-foreground/80 font-sans max-w-2xl mx-auto">
            Secure your dates for an unforgettable experience in the Himalayas.
            Fill out the form below and we'll confirm your reservation.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="max-w-4xl mx-auto bg-background rounded-2xl p-6 md:p-10 shadow-2xl"
        >
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Check-in Date */}
            <div>
              <label className="block text-sm font-sans font-medium text-header mb-2">
                Check-in Date
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal h-12",
                      !checkIn && "text-muted-header"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {checkIn ? format(checkIn, "PPP") : "Select date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={checkIn}
                    onSelect={setCheckIn}
                    disabled={(date) => date < new Date()}
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Check-out Date */}
            <div>
              <label className="block text-sm font-sans font-medium text-header mb-2">
                Check-out Date
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal h-12",
                      !checkOut && "text-muted-header"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {checkOut ? format(checkOut, "PPP") : "Select date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={checkOut}
                    onSelect={setCheckOut}
                    disabled={(date) =>
                      date < new Date() || (checkIn ? date <= checkIn : false)
                    }
                    initialFocus
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Room Selection */}
            <div>
              <label className="block text-sm font-sans font-medium text-header mb-2">
                Select Room
              </label>
              <Select value={room} onValueChange={setRoom}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Choose a room" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="valley-view">
                    Valley View Room - ₹3,500/night
                  </SelectItem>
                  <SelectItem value="forest-suite">
                    Forest Suite - ₹5,500/night
                  </SelectItem>
                  <SelectItem value="heritage-cottage">
                    Heritage Cottage - ₹8,000/night
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Guests */}
            <div>
              <label className="block text-sm font-sans font-medium text-header mb-2">
                Number of Guests
              </label>
              <div className="flex items-center h-12 border border-input rounded-lg px-4">
                <Users className="w-4 h-4 text-muted-header mr-3" />
                <button
                  type="button"
                  onClick={() => setGuests(Math.max(1, guests - 1))}
                  className="p-1 hover:bg-secondary rounded-md transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="flex-1 text-center font-medium">{guests}</span>
                <button
                  type="button"
                  onClick={() => setGuests(Math.min(6, guests + 1))}
                  className="p-1 hover:bg-secondary rounded-md transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-8 mb-8">
            <h3 className="font-serif font-bold text-lg text-header mb-6">
              Contact Information
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-sans font-medium text-header mb-2">
                  Full Name
                </label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="h-12"
                />
              </div>
              <div>
                <label className="block text-sm font-sans font-medium text-header mb-2">
                  Email Address
                </label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-12"
                />
              </div>
              <div>
                <label className="block text-sm font-sans font-medium text-header mb-2">
                  Phone Number
                </label>
                <Input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="h-12"
                />
              </div>
            </div>
          </div>

          <Button type="submit"  className="w-full">
            Request Booking
          </Button>

          <p className="text-center text-sm text-muted-header mt-4">
            No payment required now. We'll confirm availability and contact you
            within 24 hours.
          </p>
        </motion.form>
      </div>
    </section>
  );
};

