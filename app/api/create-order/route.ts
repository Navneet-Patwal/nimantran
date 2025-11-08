import Razorpay from "razorpay";
import { NextResponse, NextRequest } from "next/server";



const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export async function POST(req: NextRequest) {


  try {
    const { amount } = await req.json();
    if (!amount || amount <= 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    // Create Razorpay order dynamically
    const order = await razorpay.orders.create({
      amount: Math.round(amount * 100), // Convert ₹ to paise
      currency: "INR",
      receipt: `order_${Date.now()}`,
    });

    // Return the full order data for Razorpay checkout
    return NextResponse.json(
      {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.error("Error creating Razorpay order:", err);
    return NextResponse.json(
      { error: err.message || "Something went wrong while creating order" },
      { status: 500 }
    );
  }
}
