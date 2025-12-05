import { NextApiRequest, NextApiResponse } from 'next'
import { supabase } from '@/lib/supabase'
import { NextResponse } from 'next/server'

export async function DELETE(req: Request) {

    const { searchParams } = new URL(req.url)
  const id = searchParams.get("id")
  if (req.method !== 'DELETE') {
    return NextResponse.json({ error: 'Method not allowed' }, {status: 405})
  }

 

  if (!id) {
    return NextResponse.json({ error: 'Address ID is required' },{ status: 404 })
  }

  const { error } = await supabase
    .from('addresses')
    .delete()
    .eq('id', id)

  if (error) {
    return NextResponse.json({ error: error.message },{status:500});
  }

  return NextResponse.json({ message: 'Address deleted successfully' },{ status: 200 })
}
