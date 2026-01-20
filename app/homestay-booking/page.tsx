"use client";
import { useEffect } from "react";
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
import useAuth from "@/hooks/useAuth";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

/* ---------------- SCHEMA ---------------- */
const bookingSchema = z.object({
  bookingType: z.enum(["room", "bed"]),
  roomNumber: z.string().optional(),
  beds: z.number().min(1).max(5).optional(),
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().regex(/^\d{10}$/),
  guests: z.number().min(1).max(6),
  checkIn: z.date(),
  checkOut: z.date(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

const WHATSAPP_NUMBER = "8126978639";

/* ---------------- COMPONENT ---------------- */
export default function BookingForm() {
  const { user } = useAuth();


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
      bookingType: "room",
    },
  });

  const bookingType = watch("bookingType");
  const guests = watch("guests");
  const checkIn = watch("checkIn");
  const checkOut = watch("checkOut");

  const onSubmit = async (data: BookingFormData) => {
    try {
      await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          userId: user?.id,
          checkIn: format(data.checkIn, "yyyy-MM-dd"),
          checkOut: format(data.checkOut, "yyyy-MM-dd"),
        }),
      });

      const message = `
🏔 *New Booking Request*

👤 Name: ${data.name}
📞 Phone: ${data.phone}
📧 Email: ${data.email}

🛏 Booking Type: ${data.bookingType === "room" ? "Private Room" : "Bed"}
${data.roomNumber ? `🏠 Room: ${data.roomNumber}` : ""}
${data.beds ? `🛌 Beds: ${data.beds}` : ""}

👥 Guests: ${data.guests}
📅 Check-in: ${format(data.checkIn, "PPP")}
📅 Check-out: ${format(data.checkOut, "PPP")}
`;

      const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        message
      )}`;

      window.open(whatsappURL, "_blank");
      reset();
    } catch {
      reset();
    }


useEffect(() => {
  if (checkIn && checkOut && checkOut <= checkIn) {
    setValue("checkOut", undefined as any);
  }
}, [checkIn, checkOut, setValue]);


  };

  return (
      <section id="booking" className="py-24 bg-header relative overflow-hidden"> 
      <div className="absolute inset-0 opacity-10"> 
        <div className="absolute top-0 left-0 w-64 h-64 bg-gold rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
         <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          </div> 
          <div className="container mx-auto px-4 relative z-10">
             <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12" > 
              <span className="text-gold font-sans text-sm font-semibold uppercase tracking-wider"> Reserve Your Stay </span> 
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary-foreground mt-3 mb-4"> Book Your Mountain Escape </h2>
               <p className="text-primary-foreground/80 font-sans max-w-2xl mx-auto"> Secure your dates for an unforgettable experience in the Himalayas. Fill out the form below and we'll confirm your reservation. </p> 
               </motion.div>
      <motion.form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-4xl mx-auto bg-background rounded-2xl p-8 shadow-2xl"
      >
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Booking Type */}
          <div>
            <label className="block mb-2 text-header font-bold">Booking Type</label>
            <Select
              value={bookingType}
              onValueChange={(v) =>
                setValue("bookingType", v as "room" | "bed")
              }
            >
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="room">Room</SelectItem>
                <SelectItem value="bed">Bed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Room */}
          {bookingType === "room" && (
            <div>
              <label className="block mb-2 font-bold text-header">Select Room</label>
              <Select
                onValueChange={(v) =>
                  setValue("roomNumber", v, { shouldValidate: true })
                }
              >
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Choose room" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Room 1">Room 1</SelectItem>
                  <SelectItem value="Room 2">Room 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Beds */}
          {bookingType === "bed" && (
            <div>
              <label className="block mb-2 font-bold text-header">Number of Beds</label>
              <Select
                onValueChange={(v) =>
                  setValue("beds", Number(v), { shouldValidate: true })
                }
              >
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select beds (max 5)" />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5].map((b) => (
                    <SelectItem key={b} value={String(b)}>
                      {b} Bed{b > 1 ? "s" : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Guests */}
          <div>
            <label className="block mb-2 font-bold text-header">Guests</label>
            <div className="flex items-center h-12 border rounded-lg px-4">
              <button
                type="button"
                onClick={() =>
                  setValue("guests", Math.max(1, guests - 1))
                }
              >
                <Minus />
              </button>
              <span className="flex-1 text-center">{guests}</span>
              <button
                type="button"
                onClick={() =>
                  setValue("guests", Math.min(6, guests + 1))
                }
              >
                <Plus />
              </button>
            </div>
          </div>
        </div>

        {/* Dates */}
        {/* Dates */}
<div className="grid md:grid-cols-2 text-header gap-6 mb-8">
  {/* Check-in */}
  <Popover>
    <PopoverTrigger asChild>
      <Button variant="outline" className="h-12 justify-start">
        <CalendarIcon className="mr-2 h-4 w-4" />
        {checkIn ? format(checkIn, "PPP") : "Check-in"}
      </Button>
    </PopoverTrigger>
    <PopoverContent className="p-0">
      <Calendar
        mode="single"
        selected={checkIn}
        onSelect={(d) =>
          setValue("checkIn", d!, { shouldValidate: true })
        }
        disabled={(date) => {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          return date < today;
        }}
      />
    </PopoverContent>
  </Popover>

  {/* Check-out */}
  <Popover>
    <PopoverTrigger asChild>
      <Button variant="outline" className="h-12 justify-start">
        <CalendarIcon className="mr-2 h-4 w-4" />
        {checkOut ? format(checkOut, "PPP") : "Check-out"}
      </Button>
    </PopoverTrigger>
    <PopoverContent className="p-0">
      <Calendar
        mode="single"
        selected={checkOut}
        onSelect={(d) =>
          setValue("checkOut", d!, { shouldValidate: true })
        }
        disabled={(date) => {
          const today = new Date();
          today.setHours(0, 0, 0, 0);

          if (!checkIn) return date < today;

          const checkInDate = new Date(checkIn);
          checkInDate.setHours(0, 0, 0, 0);

          return date <= checkInDate;
        }}
      />
    </PopoverContent>
  </Popover>
</div>


        {/* Contact */}
        <h3 className="font-bold text-lg text-header mb-6"> Contact Information </h3>
        <div className="grid md:grid-cols-3 gap-6 mb-8">

          <Input placeholder="Name" onChange={(e) => setValue("name", e.target.value)} />
          <Input placeholder="Email" onChange={(e) => setValue("email", e.target.value)} />
          <Input
            placeholder="Phone"
            maxLength={10}
            onChange={(e) =>
              setValue("phone", e.target.value.replace(/\D/g, ""))
            }
          />
        </div>

        <Button className="w-full h-12 text-lg">
          Book on WhatsApp
        </Button>
      </motion.form>
      </div>
    </section>
  );
}
