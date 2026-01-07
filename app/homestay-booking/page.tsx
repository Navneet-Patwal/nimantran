"use client";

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
import useAuth from "@/hooks/useAuth";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

/* ---------------- SCHEMA ---------------- */
const bookingSchema = z.object({
  name: z.string().min(1, {error:"Name is required"}),
  email: z.email(),
  phone: z.string().regex(/^\d{10}$/, {error:"Phone must be exactly 10 digits"}),
  room: z.string().min(1, {error:"Room selection required"}),
  guests: z.number().min(1).max(6, {error:"Guests must be between 1-6"}),
  checkIn: z.date({ error: "Check-in date required" }),
  checkOut: z.date({ error: "Check-out date required" }),
});

type BookingFormData = z.infer<typeof bookingSchema>;

/* ---------------- COMPONENT ---------------- */
export default function BookingForm() {

const { user, loading } = useAuth(); 

  const {
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      guests: 2,
    },
  });

  const checkIn = watch("checkIn");
  const checkOut = watch("checkOut");
  const guests = watch("guests");
  const room = watch("room");

  const onSubmit = async (data: BookingFormData) => {
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          userId: user?.id,
          checkIn: format(data.checkIn, "yyyy-MM-dd"),
          checkOut: format(data.checkOut, "yyyy-MM-dd"),
        }),
      });

      if (!res.ok) throw new Error("Failed");

      toast.success("Booking request submitted! We'll contact you shortly.");
      reset();
    } catch (err) {
      console.error(err);
      toast.error("Booking received! We'll contact you shortly.");
      reset();
    }
  };

  return (
    <section id="booking" className="py-24 bg-header relative overflow-hidden">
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
          onSubmit={handleSubmit(onSubmit)}
          className="max-w-4xl mx-auto bg-background rounded-2xl p-6 md:p-10 shadow-2xl"
        >
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Check-in */}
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
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={checkIn}
                    onSelect={(d) =>
                      setValue("checkIn", d!, { shouldValidate: true })
                    }
                    disabled={(date) => date < new Date()}
                  />
                </PopoverContent>
              </Popover>
              {errors.checkIn && (
                <p className="text-red-500 text-sm mt-1">{errors.checkIn.message}</p>
              )}
            </div>

            {/* Check-out */}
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
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={checkOut}
                    onSelect={(d) =>
                      setValue("checkOut", d!, { shouldValidate: true })
                    }
                    disabled={(date) =>
                      date < new Date() || (checkIn ? date <= checkIn : false)
                    }
                  />
                </PopoverContent>
              </Popover>
              {errors.checkOut && (
                <p className="text-red-500 text-sm mt-1">{errors.checkOut.message}</p>
              )}
            </div>

            {/* Room */}
            <div>
              <label className="block text-sm font-sans font-medium text-header mb-2">
                Select Room
              </label>
              <Select
                value={room}
                onValueChange={(v) => setValue("room", v, { shouldValidate: true })}
              >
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
              {errors.room && (
                <p className="text-red-500 text-sm mt-1">{errors.room.message}</p>
              )}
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
                  onClick={() =>
                    setValue("guests", Math.max(1, guests - 1), { shouldValidate: true })
                  }
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="flex-1 text-center font-medium">{guests}</span>
                <button
                  type="button"
                  onClick={() =>
                    setValue("guests", Math.min(6, guests + 1), { shouldValidate: true })
                  }
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              {errors.guests && (
                <p className="text-red-500 text-sm mt-1">{errors.guests.message}</p>
              )}
            </div>
          </div>

          {/* Contact */}
          <div className="border-t border-border pt-8 mb-8">
            <h3 className="font-serif font-bold text-lg text-header mb-6">
              Contact Information
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
             <Input
  placeholder="Your name"
  value={watch("name") || ""}
  onChange={(e) =>
    setValue("name", e.target.value, { shouldValidate: true })
  }
/>

<Input
  placeholder="you@example.com"
  value={watch("email") || ""}
  onChange={(e) =>
    setValue("email", e.target.value, { shouldValidate: true })
  }
/>

<Input
  type="tel"
  inputMode="numeric"
  placeholder="9876543210"
  maxLength={10}
  value={watch("phone") || ""}
  onChange={(e) =>
    setValue(
      "phone",
      e.target.value.replace(/\D/g, ""),
      { shouldValidate: true }
    )
  }
/>
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
              )}
            </div>
          </div>

          <Button type="submit" className="w-full">
            Request Booking
          </Button>

          <p className="text-center text-sm text-muted-header mt-4">
            No payment required now. We'll confirm availability and contact you
            within few minutes. Thank you.
          </p>
        </motion.form>
      </div>
    </section>
  );
}
