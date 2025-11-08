'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function AuthCallback() {
  const router = useRouter()

  useEffect(() => {
    async function handleRedirect() {
      const { data, error } = await supabase.auth.getSession()
      if (data?.session) {
        router.push('/') // or your dashboard/home page
      } else {
        router.push('/authentication')
      }
    }
    handleRedirect()
  }, [router])

  return (
    <div className="flex justify-center items-center h-[70vh] text-gray-600">
      <p>Completing sign-in, please wait...</p>
    </div>
  )
}
