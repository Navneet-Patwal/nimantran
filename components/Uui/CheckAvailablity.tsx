"use client";

import { useState } from "react";
import { CalendarPlus, CalendarMinus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const today = new Date().toISOString().split("T")[0];

export default function CheckAvailablity() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [available, setAvailable] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!checkIn || !checkOut) {
      toast.error("Please select both dates");
      return;
    }

    setLoading(true);
    setAvailable(null);

    try {
      const res = await fetch("/api/check-availability", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ checkIn, checkOut }),
      });

      const data = await res.json();

      if (!data.available) {
        toast.error("❌ Not available for selected dates");
        setAvailable(false);
      } else {
        toast.success("✅ Dates available!");
        setAvailable(true);
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-5 duration-300 delay-200 lg:ml-auto lg:self-end lg:translate-y-12">
      <div className="bg-muted rounded-2xl p-6 shadow-2xl max-w-lg">
        <div className="grid grid-cols-2 gap-4">
          {/* Check-in */}
          <div className="relative col-span-2 lg:col-span-1">
            <CalendarPlus className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="date"
              className="pl-10 h-12 border-0 bg-white"
              min={today}
              value={checkIn}
              onChange={(e) => {
                setCheckIn(e.target.value);
                setCheckOut(""); // reset checkout if check-in changes
                setAvailable(null);
              }}
            />
          </div>

          {/* Check-out */}
          <div className="relative col-span-2 lg:col-span-1">
            <CalendarMinus className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="date"
              className="pl-10 h-12 border-0 bg-white"
              min={checkIn || today}
              disabled={!checkIn}
              value={checkOut}
              onChange={(e) => {
                setCheckOut(e.target.value);
                setAvailable(null);
              }}
            />
          </div>

          {/* Action button */}
          {available ? (
            <Button
              className="h-12 w-full bg-green-600 hover:bg-green-700 text-white font-semibold col-span-2 lg:col-span-1"
              onClick={() =>
                document
                  .getElementById("booking")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              BOOK NOW
            </Button>
          ) : (
            <Button
              className="h-12 w-full bg-primary hover:bg-primary/90 text-white font-semibold col-span-2 lg:col-span-1"
              onClick={handleSearch}
              disabled={loading}
            >
              <Search className="mr-2 h-5 w-5" />
              {loading ? "Checking..." : "SEARCH"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
