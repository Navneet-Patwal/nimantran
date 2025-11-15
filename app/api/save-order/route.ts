import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { randomUUID } from "crypto";
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // Service role key for server
)

export async function POST(req: Request) {
  console.log("✅ /api/save-order called") // <--- ADD THIS LINE

  try {
    const body = await req.json()
    console.log("📦 Order body received:", body)

    const { user_id, items, amount, payment_id } = body;

      const token = randomUUID();


    const { error } = await supabase.from('orders').insert([
      {
        user_id,
        items,
        amount,
        payment_id,
        status: 'paid',
        access_token: token,
        expires_at: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
      },
    ])

  
    if (error) {
      console.error("❌ Supabase insert error:", error)
      return NextResponse.json({ success: false, error })
    }

    console.log("✅ Order inserted successfully, token:", token)
    return NextResponse.json({ success: true, access_token: token }) // ✅ RETURN TOKEN
  } catch (err: any) {
    console.error("❌ Unexpected error in /api/save-order:", err)
    return NextResponse.json({ success: false, error: err.message })
  }
}

