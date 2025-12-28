import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();
  

    const text = `
📩 NEW BOOKING REQUEST

👤 Name: ${data.name}
📞 Phone: ${data.phone}
📧 Email: ${data.email}

🏨 Room: ${data.room}
👥 Guests: ${data.guests}

📅 Check-in: ${data.checkIn}
📅 Check-out: ${data.checkOut}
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
