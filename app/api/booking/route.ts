import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {

  
  try {
    const data1 = await req.json();
    console.log("Received booking data:", data1);
    const {data, error } = await supabase
      .from("bookings")
      .insert({
       name: data1.name,
       room_type: data1.room,
  email: data1.email,
  user_id: data1.userId,
  guests: data1.guests,
  phone: data1.phone,
  check_in: data1.checkIn,
  check_out: data1.checkOut,
      });

    console.log({ data, error });
  
  



    const text = `
📩 NEW BOOKING REQUEST

👤 Name: ${data1.name}
📞 Phone: ${data1.phone}
📧 Email: ${data1.email}

🏨 Room: ${data1.room}
👥 Guests: ${data1.guests}

📅 Check-in: ${data1.checkIn}
📅 Check-out: ${data1.checkOut}
`;

    const url = `https://api.telegram.org/bot${process.env.TG_BOT_TOKEN}/sendMessage`;

    const telegramRes = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: process.env.TG_CHAT_ID,
        text,
      }),
    });

    const telegramData = await telegramRes.json();

    if (!telegramRes.ok || !telegramData.ok) {
      console.error("Telegram error:", telegramData);
      return NextResponse.json(
        { success: false, error: telegramData },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("API crash:", err);
    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}
