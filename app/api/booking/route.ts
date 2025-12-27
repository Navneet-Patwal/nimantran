import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const data = await req.json();

  const message = `
📢 *New Booking Request*

👤 Name: ${data.name}
📞 Phone: ${data.phone}
📧 Email: ${data.email}

🏨 Room: ${data.room}
👥 Guests: ${data.guests}
📅 Check-in: ${data.checkIn}
📅 Check-out: ${data.checkOut}
`;

  await fetch("https://api.callmebot.com/whatsapp.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      phone: "91XXXXXXXXXX", // owner number
      text: message,
      apikey: process.env.CALLMEBOT_API_KEY,
    }),
  });

  return NextResponse.json({ success: true });
}
