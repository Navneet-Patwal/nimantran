"use client";

import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { useState, useEffect } from "react";
import { products } from "@/data/products";
import { z } from "zod";
import { PenBoxIcon, Trash } from "lucide-react";

const AddressSchema = z.object({
  fullName: z.string().min(2),
  phone: z.string().min(10),
  address: z.string().min(5),
  city: z.string().min(2),
  pincode: z.string().min(4),
  state: z.string().min(2),
});

type AddressInput = z.infer<typeof AddressSchema>;

type Address = {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  state: string;
};

export default function CheckoutClient({ user }: { user: any }) {
  const { cart, clearCart } = useCart();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [showForm, setShowForm] = useState(false);

  const [addresses, setAddresses] = useState<Address[]>(user.addresses || []);

  useEffect(() => {
    const loadAddresses = async () => {
      const res = await fetch(`/api/address/get-addresses?user_id=${user.id}`);
      const data = await res.json();
      setAddresses(data);
    };

    loadAddresses();
  }, []);

  // Form state
  const [formData, setFormData] = useState<AddressInput>({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    state: "",
  });

  const items = products.filter((p) => cart.find((item) => item.id === p.id));

  const totalAmount = items.reduce((acc, product) => {
    const item = cart.find((i) => i.id === product.id);
    return acc + product.price * (item?.quantity || 1);
  }, 0);

  // SAVE ADDRESS

  const handleFormSubmit = async () => {
    const parsed = AddressSchema.safeParse(formData);

    if (!parsed.success) {
      alert("Invalid address. Please fill all fields properly.");
      console.log(parsed.error);
      return;
    }

    const res = await fetch("/api/address/save-address", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id: user.id,
        ...parsed.data,
      }),
    });

    const saved = await res.json();

    // Fetch latest addresses
    const refresh = await fetch(
      `/api/address/get-addresses?user_id=${user.id}`
    );
    const latest = await refresh.json();

    setAddresses(latest);
    setSelectedAddress(saved);
    setShowForm(false);
  };


  //Delete address
 const handleDeleteAddress = async (id: string) => {
  if (!confirm('Are you sure you want to delete this address?')) return

  const res = await fetch(`/api/address/delete-address?id=${id}`, {
    method: 'DELETE',
  })

  const data = await res.json()

  if (res.ok) {
    setAddresses((prev) => prev.filter((a) => a.id !== id))
    if (selectedAddress?.id === id) setSelectedAddress(null)
  } else {
    alert('Failed to delete address: ' + data.error)
  }
}

// Edit address
const handleEditAddress =async  (id: string) => {
  
     const res = await fetch(`/api/address/get-address-update?addr_id=${id}`);
     const data = res.json();
     console.log("gettted hjgjh", data);
}

  // PAYMENT

  const handlePayment = async () => {
    if (!cart.length) return alert("Your cart is empty.");
    if (!selectedAddress) return alert("Please select or add an address.");

    setLoading(true);

    const orderRes = await fetch("/api/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: totalAmount }),
    });

    const order = await orderRes.json();

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: "Nimantran Homestay",
      description: "Order Payment",
      order_id: order.id,
      handler: async function (response: any) {
        const saveRes = await fetch("/api/save-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            user_id: user.id,
            items: cart,
            amount: totalAmount,
            address: selectedAddress,
            payment_id: response.razorpay_payment_id,
          }),
        });

        const data = await saveRes.json();
        clearCart();

        if (data.access_token) {
          router.push(`/success?token=${data.access_token}`);
        } else {
          router.push("/");
        }
      },
      prefill: { name: user.email, email: user.email },
      theme: { color: "#4CAF50" },
    };

    const razor = new (window as any).Razorpay(options);
    razor.open();
    setLoading(false);
  };

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />

      <section className="max-w-xl mx-auto py-10">
        <h2 className="text-2xl text-header font-bold mb-4">
          Delivery Address
        </h2>

        {/* EXISTING ADDRESSES */}
        {addresses.length > 0 && (
          <div className="space-y-3 mb-4">
            {addresses.map((addr: Address) => (
              <div
                key={addr.id}
                className={`p-4 border rounded-xl cursor-pointer flex justify-between items-center ${
                  selectedAddress?.id === addr.id
                    ? "border-green-600"
                    : "border-gray-300"
                }`}
                onClick={() => setSelectedAddress(addr)} // Move click here
              >
                <div>
                  <p className="font-semibold">{addr.fullName}</p>
                  <p>
                    {addr.address}, {addr.city}
                  </p>
                  <p>
                    {addr.state} - {addr.pincode}
                  </p>
                  <p>Phone: {addr.phone}</p>
                </div>

                <div
                  className="flex space-x-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  
                  {/* <Button title="Edit"
                  onClick={() => handleEditAddress(addr.id)}>
                    <PenBoxIcon />
                  </Button> */}
                  <Button title="Delete"
                   onClick={() => handleDeleteAddress(addr.id)} >
                    <Trash />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ADD NEW ADDRESS BTN */}
        {!showForm && (
          <Button onClick={() => setShowForm(true)} className="mb-4">
            + Add New Address
          </Button>
        )}

        {/* ADDRESS FORM */}
        {showForm && (
          <div className="p-4 border rounded-xl mb-6 space-y-3">
            <input
              className="w-full p-2 border rounded"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, fullName: e.target.value }))
              }
            />
            <input
              className="w-full p-2 border rounded"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, phone: e.target.value }))
              }
            />
            <textarea
              className="w-full p-2 border rounded"
              placeholder="Complete Address"
              value={formData.address}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, address: e.target.value }))
              }
            />
            <input
              className="w-full p-2 border rounded"
              placeholder="City"
              value={formData.city}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, city: e.target.value }))
              }
            />
            <input
              className="w-full p-2 border rounded"
              placeholder="State"
              value={formData.state}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, state: e.target.value }))
              }
            />
            <input
              className="w-full p-2 border rounded"
              placeholder="Pincode"
              value={formData.pincode}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, pincode: e.target.value }))
              }
            />

            <Button onClick={handleFormSubmit}>Save Address</Button>
          </div>
        )}

        {/* CHECKOUT */}
        <h1 className="text-3xl font-bold mb-4 mt-6 text-header text-center">
          Checkout
        </h1>
        <p className="text-gray-600 text-center mb-4">
          Amount to pay: <strong>₹{totalAmount}</strong>
        </p>

        <div className="text-center">
          <Button
            onClick={handlePayment}
            disabled={loading || !selectedAddress}
            className="bg-primary text-white px-6 py-3 rounded-xl"
          >
            {loading ? "Processing..." : "Pay Now"}
          </Button>

          {!selectedAddress && (
            <p className="text-red-500 text-sm mt-2">
              Please select or add an address to continue.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
