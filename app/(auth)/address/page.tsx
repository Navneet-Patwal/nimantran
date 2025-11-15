"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  Home,
  MapPin,
  Phone,
  User,
  Plus,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function AddressPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    full_name: "",
    address_line1: "",
    address_line2: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",
  });

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
        return;
      }
      setUser(user);

      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (profile) setProfile(profile);
      setLoading(false);
    })();
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;

    const { error } = await supabase.from("profiles").upsert({
      id: user.id,
      email: user.email,
      ...form,
      created_at: new Date(),
    });

    if (!error) {
      alert("Address saved successfully!");
      router.push("/checkout");
    } else {
      alert("Failed to save address: " + error.message);
    }
  }

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-500">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 flex flex-col items-center">
      {/* 🏞️ Header Image */}
      <div className="relative w-full h-40 bg-[url('https://images.unsplash.com/photo-1580910051073-1c30d4780e63?auto=format&fit=crop&w=1350&q=80')] bg-cover bg-center rounded-b-3xl shadow-md">
        <div className="absolute inset-0 bg-black/30 rounded-b-3xl flex items-center justify-center">
          <h1 className="text-white text-2xl font-bold tracking-wide">Delivery Address</h1>
        </div>
      </div>

      {/* Main Card Section */}
      <div className="w-full max-w-md -mt-10 z-10">
        {profile && !showForm ? (
          <Card className="mx-4 shadow-xl rounded-3xl backdrop-blur-md bg-white/90 border border-gray-100">
            <CardHeader className="text-center pb-2">
              <Home className="mx-auto h-10 w-10 text-green-600" />
              <h2 className="text-xl font-semibold mt-2">Your Saved Address</h2>
              <p className="text-gray-500 text-sm">
                Choose this address or add a new one
              </p>
            </CardHeader>

            <CardContent className="space-y-2 text-sm bg-white rounded-xl p-4 shadow-inner">
              <p className="flex items-center gap-2">
                <User size={16} className="text-green-600" />{" "}
                <b>{profile.full_name}</b>
              </p>
              <p className="flex items-center gap-2">
                <MapPin size={16} className="text-green-600" />{" "}
                {profile.address_line1}
              </p>
              {profile.address_line2 && (
                <p className="ml-6 text-gray-600">{profile.address_line2}</p>
              )}
              <p className="ml-6">
                {profile.city}, {profile.state} - {profile.pincode}
              </p>
              <p className="flex items-center gap-2">
                <Phone size={16} className="text-green-600" /> {profile.phone}
              </p>
            </CardContent>

            <CardFooter className="flex flex-col gap-3 mt-2">
              <Button
                onClick={() => router.push("/checkout")}
                className="bg-green-600 hover:bg-green-700 text-white w-full flex items-center justify-center gap-2"
              >
                <CheckCircle size={16} /> Use This Address
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowForm(true)}
                className="w-full flex items-center justify-center gap-2 border-green-500 text-green-600 hover:bg-green-50"
              >
                <Plus size={16} /> Add New Address
              </Button>
            </CardFooter>
          </Card>
        ) : (
          <Card className="mx-4 shadow-xl rounded-3xl bg-white/90 backdrop-blur-md border border-gray-100">
            <CardHeader className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold">Add New Address</h2>
                <p className="text-gray-500 text-sm">
                  Please fill in your delivery details
                </p>
              </div>
              <ArrowLeft
                onClick={() => setShowForm(false)}
                className="text-gray-500 hover:text-green-600 cursor-pointer"
              />
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex gap-2 items-center">
                  <User size={18} className="text-green-600" />
                  <Input
                    placeholder="Full Name"
                    value={form.full_name}
                    onChange={(e) =>
                      setForm({ ...form, full_name: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="flex gap-2 items-center">
                  <MapPin size={18} className="text-green-600" />
                  <Input
                    placeholder="Address Line 1"
                    value={form.address_line1}
                    onChange={(e) =>
                      setForm({ ...form, address_line1: e.target.value })
                    }
                    required
                  />
                </div>

                <Input
                  placeholder="Address Line 2 (Optional)"
                  value={form.address_line2}
                  onChange={(e) =>
                    setForm({ ...form, address_line2: e.target.value })
                  }
                />

                <div className="grid grid-cols-2 gap-3">
                  <Input
                    placeholder="City"
                    value={form.city}
                    onChange={(e) =>
                      setForm({ ...form, city: e.target.value })
                    }
                    required
                  />
                  <Input
                    placeholder="State"
                    value={form.state}
                    onChange={(e) =>
                      setForm({ ...form, state: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Input
                    placeholder="Pincode"
                    value={form.pincode}
                    onChange={(e) =>
                      setForm({ ...form, pincode: e.target.value })
                    }
                    required
                  />
                  <Input
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white mt-4"
                >
                  Save Address
                </Button>
              </form>
            </CardContent>
          </Card>
        )}
      </div>

      {/* 🌿 Decorative Bottom Illustration */}
      {!profile && !showForm && (
        <img
          src="https://illustrations.popsy.co/green/nature.svg"
          alt="No Address"
          className="w-60 mt-10 opacity-90"
        />
      )}
    </div>
  );
}
