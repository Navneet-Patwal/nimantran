'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Lock, User } from 'lucide-react';
import Image from 'next/image';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <section className="flex min-h-screen md:lg:-mx-20 items-center justify-center bg-muted overflow-hidden">
      <motion.div
        // Flip flex direction based on state
        animate={{
          flexDirection: isLogin ? 'row' : 'row-reverse',
        }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        className="relative flex w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden"
      >
        {/* IMAGE SIDE */}
        <motion.div
          key={isLogin ? 'login-image' : 'register-image'}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="relative w-1/2 hidden lg:block"
        >
          <Image
            src={
              isLogin
                ? '/assets/urgam-valley.webp'
                : '/assets/urgam-valley.webp'
            }
            alt="Auth background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <motion.h3
              key={isLogin ? 'login-text' : 'register-text'}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="text-white text-3xl font-bold text-center px-6"
            >
              {isLogin
                ? 'Reconnect with the serenity of Urgam Valley'
                : 'Join the Nimantran Homestay Family'}
            </motion.h3>
          </div>
        </motion.div>

        {/* FORM SIDE */}
        <AnimatePresence mode="wait">
          <motion.div
            key={isLogin ? 'login-form' : 'register-form'}
            initial={{ x: isLogin ? -100 : 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: isLogin ? 100 : -100, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="w-full lg:w-1/2 flex items-center justify-center p-10"
          >
            <div className="max-w-md w-full">
              <h2 className="text-3xl font-bold text-center text-header mb-6">
                {isLogin ? 'Welcome Back' : 'Create an Account'}
              </h2>

              {/* Social Login */}
              <div className="flex justify-center mb-6">
                <Button
                  onClick={() => console.log('Google login')}
                  variant="outline"
                  className="w-2/3 flex items-center justify-center gap-2"
                >
                  <Image src="/icons/google.svg" alt="Google" width={20} height={20} /> Google
                </Button>
              </div>

              <form className="space-y-5">
                {!isLogin && (
                  <div>
                    <label className="text-sm font-medium text-gray-700">Full Name</label>
                    <Input type="text" placeholder="John Doe" className="mt-1" required />
                  </div>
                )}
                <div>
                  <label className="text-sm font-medium text-gray-700">Email</label>
                  <Input type="email" placeholder="you@example.com" className="mt-1" required />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Password</label>
                  <Input type="password" placeholder="••••••••" className="mt-1" required />
                </div>
                {!isLogin && (
                  <div>
                    <label className="text-sm font-medium text-gray-700">Confirm Password</label>
                    <Input type="password" placeholder="••••••••" className="mt-1" required />
                  </div>
                )}
                <div className="flex justify-between items-center text-sm">
                  {isLogin && (
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="accent-lime-600" /> Remember me
                    </label>
                  )}
                  <a href="#" className="text-lime-600 hover:underline">
                    {isLogin ? 'Forgot password?' : ''}
                  </a>
                </div>

                <Button className="w-full bg-lime-600 hover:bg-lime-700 text-white py-2 mt-2 rounded-xl transition">
                  {isLogin ? (
                    <>
                      <Lock className="mr-2 h-4 w-4" /> Login
                    </>
                  ) : (
                    <>
                      <User className="mr-2 h-4 w-4" /> Register
                    </>
                  )}
                </Button>
              </form>

              <p className="text-center text-sm text-gray-500 mt-6">
                {isLogin ? (
                  <>
                    Don’t have an account?{' '}
                    <button
                      onClick={() => setIsLogin(false)}
                      className="text-lime-600 font-medium hover:underline"
                    >
                      Register
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{' '}
                    <button
                      onClick={() => setIsLogin(true)}
                      className="text-lime-600 font-medium hover:underline"
                    >
                      Login
                    </button>
                  </>
                )}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
