'use client'
import { useRouter } from 'next/navigation'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'

export default function SuccessPage() {
  const router = useRouter()

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-green-50 px-6">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-white shadow-xl rounded-2xl p-10 max-w-md text-center"
      >
        <div className="flex justify-center mb-4">
          <CheckCircle className="text-green-500" size={80} />
        </div>

        <h1 className="text-3xl font-bold text-green-600 mb-3">
          Payment Successful!
        </h1>
        <p className="text-gray-600 mb-6">
          Thank you for ordering with <strong>Nimantran Homestay</strong> 🌿  
          We’ve received your payment and confirmed your order.
        </p>

        <div className="space-y-3">
          <Button
            className="w-full bg-green-600 hover:bg-green-700 text-white"
            onClick={() => router.push('/')}
          >
            Back to Home
          </Button>

          <Button
            variant="outline"
            className="w-full border-green-500 text-green-600 hover:bg-green-100"
            onClick={() => router.push('/myorders')}
          >
            View My Orders
          </Button>
        </div>
      </motion.div>

    </main>
  )
}
