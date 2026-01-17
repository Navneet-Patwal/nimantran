import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const message = `
🛒 New Order Received

Items:
${body.items.map(
  (i: any, idx: number) =>
    `${idx + 1}. ${i.name} × ${i.quantity}`
).join("\n")}

Total: ₹${body.total}
`;

  await fetch(`https://api.telegram.org/bot${process.env.TG_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: process.env.TG_CHAT_ID,
      text: message,
    }),
  });

  return NextResponse.json({ success: true });
}
