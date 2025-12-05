'use client'
import useAuth from '@/hooks/useAuth'
import CheckoutClient from './CheckoutClient'
import { redirect } from 'next/navigation'

export default function CheckoutPage() {
  const { user, loading } = useAuth()

  if (loading) return <p>Loading...</p>

  
  if (!user) {
    redirect('/authentication')
  }

  return <CheckoutClient user={user} />
}