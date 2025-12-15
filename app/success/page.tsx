'use client'
import { redirect, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const router = useRouter();
  const [valid, setValid] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const params = await searchParams; // ✅ await it
      const token = params?.token;
      console.log("✅ Token in success page:", token);

      if (!token) {
        router.replace('/');
        return;
      }

      // Validate token
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('access_token', token)
        .gt('expires_at', new Date().toISOString())
        .single();

      if (error || !data) {
        router.replace('/');
        return;
      }

      setValid(true);
      setLoading(false);
    })();
  }, [router, searchParams]);

  if (loading) {
    return (
      <main className="flex items-center justify-center min-h-screen">
        <p>Validating payment...</p>
      </main>
    );
  }

  if (!valid) {
    return null;
  }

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
            onClick={() => router.push('/dashboard')}
          >
            View My Orders
          </Button>
        </div>
      </motion.div>
    </main>
  );
}
