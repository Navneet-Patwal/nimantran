'use client'
import { useCart } from '@/context/CartContext'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import Script from 'next/script'
import { useState } from 'react'
import { products } from '@/data/products'

export default function CheckoutClient({ user }: { user: any }) {
  const { cart, clearCart } = useCart()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
   const items = products.filter((p) => cart.find((item) => item.id === p.id));

  const totalAmount =  items.reduce((acc, product) => {
    const item = cart.find((i) => i.id === product.id);
    return acc + product.price * (item?.quantity || 1);
  }, 0);


  const handlePayment = async () => {
    if (!cart.length) return alert('Your cart is empty.')
    setLoading(true)

    // Create Razorpay order on backend
    const orderRes = await fetch('/api/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: totalAmount }),
    });

 

    if (!orderRes.ok) throw new Error('Order creation failed');

    const order = await orderRes.json()
     console.log("order: ",order);
    if (!(window as any).Razorpay)
      throw new Error('Razorpay SDK not loaded');

    if (order.error) {
  alert("Error creating order: " + order.error);
  setLoading(false);
  return;
}


    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'Nimantran Homestay',
      description: 'Order Payment',
      order_id: order.id,
      handler: async function (response: any) {
  console.log("🧾 Payment successful:", response); // <--- add this
  try {
    const res = await fetch('/api/save-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: user?.id,
        items: cart,
        amount: totalAmount,
        payment_id: response.razorpay_payment_id,
      }),
    });
    const result = await res.json();
    console.log("💾 Order save response:", result);
  } catch (err) {
    console.error("❌ Error saving order:", err);
  }
  clearCart();
  router.push('/success');
},
      prefill: { name: user.email, email: user.email },
      theme: { color: '#4CAF50' },
    }

    const razor = new (window as any).Razorpay(options)
    razor.open()
    setLoading(false)
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <section className="max-w-md mx-auto py-16 text-center">
        <h1 className="text-3xl font-bold mb-6">Checkout</h1>
        <p className="text-gray-600 mb-4">Amount to pay: <strong>₹{totalAmount}</strong></p>
        <Button
          onClick={handlePayment}
          disabled={loading}
          className="bg-primary text-white px-6 py-3 rounded-xl"
        >
          {loading ? 'Processing...' : 'Pay Now'}
        </Button>
      </section>
    </>
  )
}
