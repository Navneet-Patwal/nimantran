'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input'; // if this doesn't forward ref, see fallback below
import { Button } from '@/components/ui/button';
import { Lock, User } from 'lucide-react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";


const authSchema = z
  .object({
    mode: z.enum(['login', 'register']),
    name: z.string().min(2, { message: 'Name must be at least 2 characters' }).optional(),
    email: z.email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().optional(),
  })

type AuthFormData = z.infer<typeof authSchema>;

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);


  const form = useForm<z.infer<typeof authSchema>>({
    resolver: zodResolver(authSchema),
    defaultValues: {
      name: "",
      email:"",
      password:"",
    },
  })

  function onSubmit(values: z.infer<typeof authSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values)
  }


  return (
    <section className="flex h-[82vh] items-center justify-center bg-muted  overflow-hidden">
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
          <Image src="/assets/urgam-valley.webp" alt="Auth background" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <motion.h3
              key={isLogin ? 'login-text' : 'register-text'}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-white text-3xl font-bold text-center px-6"
            >
              {isLogin ? 'Reconnect with the serenity of Urgam Valley' : 'Join the Nimantran Homestay Family'}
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
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="you@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
            
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
              

              <p className="text-center text-sm text-gray-500 mt-6">
                {isLogin ? (
                  <>
                    Don’t have an account?{' '}
                    <button type="button" onClick={() => setIsLogin(false)} className="text-lime-600 font-medium hover:underline">
                      Register
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{' '}
                    <button type="button" onClick={() => setIsLogin(true)} className="text-lime-600 font-medium hover:underline">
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
