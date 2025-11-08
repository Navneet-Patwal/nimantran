'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Lock, User, Mail, Loader2, LogIn } from 'lucide-react'
import Image from 'next/image'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { supabase } from '@/lib/supabase';

const authSchema = z.object({
  email: z.email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(2, 'Name must be at least 2 characters').optional(),
})

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  const form = useForm<z.infer<typeof authSchema>>({
    resolver: zodResolver(authSchema),
    defaultValues: { name: '', email: '', password: '' },
  })

  async function onSubmit(values: z.infer<typeof authSchema>) {
    setError(null)
    setMessage(null)
    setIsLoading(true)

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email: values.email,
          password: values.password,
        })
        if (error) throw error
        setMessage('Signed in successfully!')
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: values.email,
          password: values.password,
          options: { data: { name: values.name } ,
        emailRedirectTo: `${window.location.origin}/callback`,
        },
        })
        if (error) throw error
        setMessage('Account created! Please check your email to confirm.')
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  async function handleGoogleLogin() {
    setIsLoading(true)
    setError(null)
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: `${window.location.origin}/` },
      })
      if (error) throw error
    } catch (err: any) {
      setError(err.message)
      setIsLoading(false)
    }
  }

  return (
    <section className="flex h-[82vh] items-center justify-center bg-muted overflow-hidden">
      <motion.div
        animate={{ flexDirection: isLogin ? 'row' : 'row-reverse' }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="relative flex w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden"
      >
        {/* IMAGE SIDE */}
        <motion.div
          key={isLogin ? 'login-image' : 'register-image'}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative w-1/2 hidden lg:block"
        >
          <Image
            src="/assets/urgam-valley.webp"
            alt="Auth background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <motion.h3
              key={isLogin ? 'login-text' : 'register-text'}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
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
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 flex items-center justify-center p-10"
          >
            <div className="max-w-md w-full">
              <h2 className="text-3xl font-bold text-center text-header mb-6">
                {isLogin ? 'Welcome Back' : 'Create an Account'}
              </h2>

              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  {!isLogin && (
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="you@example.com"
                            type="email"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="******"
                            type="password"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full"
                  >
                    {isLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    ) : (
                      <LogIn className="h-4 w-4 mr-2" />
                    )}
                    {isLogin ? 'Login' : 'Register'}
                  </Button>
                </form>
              </Form>

              <div className="mt-4 flex items-center justify-center">
                <span className="text-gray-500 text-sm mx-2">or</span>
              </div>

              <Button
                variant="outline"
                onClick={handleGoogleLogin}
                disabled={isLoading}
                className="w-full mt-4 flex items-center justify-center"
              >
                <Image
                  src="/icons/google.svg"
                  alt="Google"
                  width={18}
                  height={18}
                  className="mr-2"
                />
                Continue with Google
              </Button>

              {error && (
                <p className="text-red-500 text-sm text-center mt-3">{error}</p>
              )}
              {message && (
                <p className="text-green-600 text-sm text-center mt-3">
                  {message}
                </p>
              )}

              <p className="text-center text-sm text-gray-500 mt-6">
                {isLogin ? (
                  <>
                    Don’t have an account?{' '}
                    <button
                      type="button"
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
                      type="button"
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
  )
}
