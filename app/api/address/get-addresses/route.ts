import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function GET(req: Request) {
  
  const { searchParams } = new URL(req.url)
  const user_id = searchParams.get("user_id")

  const { data, error } = await supabase
    .from("addresses")
    .select("*")
    .eq("user_id", user_id)

  if (error) {
    console.log("Error fetching addresses:", error)
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  return NextResponse.json(data)
}
