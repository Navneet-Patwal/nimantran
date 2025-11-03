// 'use client';

// import { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Input } from '@/components/ui/input';
// import { Button } from '@/components/ui/button';
// import { Lock, User } from 'lucide-react';
// import Image from 'next/image';
// // import { account, ID } from '../../../lib/appwrite';
// import { useForm } from 'react-hook-form';
// import { z } from 'zod';
// import { zodResolver } from '@hookform/resolvers/zod';


// const authSchema = z
//   .object({
//     mode: z.enum(['login', 'register']),
//     name: z.string().optional(),
//     email: z.string().email('Invalid email address'),
//     password: z.string().min(6, 'Password must be at least 6 characters'),
//     confirmPassword: z.string().optional(),
//   })
//   .refine(
//     (data) => data.mode === 'login' || (data.name && data.name.length >= 2),
//     { message: 'Name is required', path: ['name'] }
//   )
//   .refine(
//     (data) => data.mode === 'login' || data.password === data.confirmPassword,
//     { message: "Passwords don't match", path: ['confirmPassword'] }
//   );

// type AuthFormData = z.infer<typeof authSchema>;

// export default function AuthPage() {
//   const [isLogin, setIsLogin] = useState(true);
//   const [loading, setLoading] = useState(false);
//   const [loggedInUser, setLoggedInUser] = useState<any>(null);
//   const [error, setError] = useState<string | null>(null);

//   // ✅ useForm with a single schema
//   const {
//     register,
//     handleSubmit,
//     setValue,
//     reset,
//     formState: { errors },
//   } = useForm<AuthFormData>({
//     resolver: zodResolver(authSchema),
//     defaultValues: { mode: 'login' },
//   });

//   // Automatically update `mode` field when switching
//   useEffect(() => {
//     setValue('mode', isLogin ? 'login' : 'register');
//   }, [isLogin, setValue]);

//   // ====================
//   // 💡 APPWRITE AUTH LOGIC
//   // ====================
//   const login = async (email: string, password: string) => {
//     setLoading(true);
//     setError(null);
//     try {
//       await account.createEmailPasswordSession(email, password);
//       const user = await account.get();
//       setLoggedInUser(user);
//     } catch (err: any) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const registerUser = async (name: string, email: string, password: string) => {
//     setLoading(true);
//     setError(null);
//     try {
//       await account.create(ID.unique(), email, password, name);
//       await login(email, password);
//     } catch (err: any) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const logout = async () => {
//     await account.deleteSession('current');
//     setLoggedInUser(null);
//   };

//   // ====================
//   // 🚀 FORM SUBMIT
//   // ====================
//   const onSubmit = (data: AuthFormData) => {
//     if (data.mode === 'login') login(data.email, data.password);
//     else registerUser(data.name!, data.email, data.password);
//   };

//   //LOGGED-IN VIEW
//   // ====================
//   if (loggedInUser) {
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center bg-lime-50">
//         <h2 className="text-2xl font-bold mb-4 text-lime-700">
//           Welcome, {loggedInUser.name} 🌿
//         </h2>
//         <p className="text-gray-500 mb-6">{loggedInUser.email}</p>
//         <Button onClick={logout} className="bg-lime-600 hover:bg-lime-700 text-white">
//           Logout
//         </Button>
//       </div>
//     );
//   }

//   // ====================
//   // AUTH FORM
//   // ====================
//   return (
//     <section className="flex h-[82vh] items-center justify-center bg-muted md:lg:-mx-20 overflow-hidden">
//       <motion.div
//         animate={{ flexDirection: isLogin ? 'row' : 'row-reverse' }}
//         transition={{ duration: 0.8, ease: 'easeInOut' }}
//         className="relative flex w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden"
//       >
//         {/* IMAGE SIDE */}
//         <motion.div
//           key={isLogin ? 'login-image' : 'register-image'}
//           initial={{ opacity: 0, scale: 1.05 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.8 }}
//           className="relative w-1/2 hidden lg:block"
//         >
//           <Image
//             src="/assets/urgam-valley.webp"
//             alt="Auth background"
//             fill
//             className="object-cover"
//           />
//           <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
//             <motion.h3
//               key={isLogin ? 'login-text' : 'register-text'}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               className="text-white text-3xl font-bold text-center px-6"
//             >
//               {isLogin
//                 ? 'Reconnect with the serenity of Urgam Valley'
//                 : 'Join the Nimantran Homestay Family'}
//             </motion.h3>
//           </div>
//         </motion.div>

//         {/* FORM SIDE */}
//         <AnimatePresence mode="wait">
//           <motion.div
//             key={isLogin ? 'login-form' : 'register-form'}
//             initial={{ x: isLogin ? -100 : 100, opacity: 0 }}
//             animate={{ x: 0, opacity: 1 }}
//             transition={{ duration: 0.6 }}
//             className="w-full lg:w-1/2 flex items-center justify-center p-10"
//           >
//             <div className="max-w-md w-full">
//               <h2 className="text-3xl font-bold text-center text-header mb-6">
//                 {isLogin ? 'Welcome Back' : 'Create an Account'}
//               </h2>

//               <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
//                 {!isLogin && (
//                   <div>
//                     <label className="text-sm font-medium text-gray-700">Full Name</label>
//                     <Input {...register('name')} placeholder="John Doe" className="mt-1" />
//                     {errors.name && (
//                       <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
//                     )}
//                   </div>
//                 )}

//                 <div>
//                   <label className="text-sm font-medium text-gray-700">Email</label>
//                   <Input {...register('email')} placeholder="you@example.com" className="mt-1" />
//                   {errors.email && (
//                     <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
//                   )}
//                 </div>

//                 <div>
//                   <label className="text-sm font-medium text-gray-700">Password</label>
//                   <Input
//                     type="password"
//                     {...register('password')}
//                     placeholder="••••••••"
//                     className="mt-1"
//                   />
//                   {errors.password && (
//                     <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
//                   )}
//                 </div>

//                 {!isLogin && (
//                   <div>
//                     <label className="text-sm font-medium text-gray-700">Confirm Password</label>
//                     <Input
//                       type="password"
//                       {...register('confirmPassword')}
//                       placeholder="••••••••"
//                       className="mt-1"
//                     />
//                     {errors.confirmPassword && (
//                       <p className="text-red-500 text-xs mt-1">
//                         {errors.confirmPassword.message}
//                       </p>
//                     )}
//                   </div>
//                 )}

//                 {error && <p className="text-red-500 text-sm text-center">{error}</p>}

//                 <Button
//                   type="submit"
//                   disabled={loading}
//                   className="w-full bg-lime-600 hover:bg-lime-700 text-white py-2 mt-2 rounded-xl transition"
//                 >
//                   {loading ? 'Please wait...' : isLogin ? (
//                     <>
//                       <Lock className="mr-2 h-4 w-4" /> Login
//                     </>
//                   ) : (
//                     <>
//                       <User className="mr-2 h-4 w-4" /> Register
//                     </>
//                   )}
//                 </Button>
//               </form>

//               <p className="text-center text-sm text-gray-500 mt-6">
//                 {isLogin ? (
//                   <>
//                     Don’t have an account?{' '}
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setIsLogin(false);
//                         reset();
//                       }}
//                       className="text-lime-600 font-medium hover:underline"
//                     >
//                       Register
//                     </button>
//                   </>
//                 ) : (
//                   <>
//                     Already have an account?{' '}
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setIsLogin(true);
//                         reset();
//                       }}
//                       className="text-lime-600 font-medium hover:underline"
//                     >
//                       Login
//                     </button>
//                   </>
//                 )}
//               </p>
//             </div>
//           </motion.div>
//         </AnimatePresence>
//       </motion.div>
//     </section>
//   );
// }
