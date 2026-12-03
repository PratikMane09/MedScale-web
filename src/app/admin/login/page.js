'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import adminService from '@/lib/api/adminService';
import Link from 'next/link';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export default function AdminLoginPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setServerError('');
    try {
      const res = await adminService.loginAdmin(data);
      if (res?.data) {
        localStorage.setItem('medscale_admin', JSON.stringify(res.data));
        if (res.data.token) {
          localStorage.setItem('medscale_auth_token', res.data.token);
        }
      }
      setSuccess(true);
      setTimeout(() => router.push('/admin/dashboard'), 800);
    } catch (err) {
      setServerError(err.message || 'Invalid administrator credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 py-12 px-4 flex justify-center items-center relative overflow-hidden">
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-slate-800/80 backdrop-blur-xl border border-slate-700/50 shadow-2xl rounded-3xl p-8 relative z-10 text-white"
      >
        <AnimatePresence mode="wait">
          {!success ? (
            <motion.div
              key="login-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="text-center mb-8">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-400/10 px-3 py-1 rounded-full border border-teal-500/20">
                  Platform Operations
                </span>
                <h1 className="text-3xl font-extrabold text-white mt-3 tracking-tight">
                  MedScale <span className="text-teal-400">Admin</span>
                </h1>
                <p className="text-slate-400 font-medium mt-2 text-sm">
                  Sign in to manage global hospitals & platform entities.
                </p>
              </div>

              {serverError && (
                <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-xl text-sm font-medium flex items-center gap-2">
                  ⚠️ {serverError}
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Admin Email</label>
                  <input
                    type="email"
                    {...register('email')}
                    placeholder="admin@medscale.com"
                    className={`w-full px-4 py-3 rounded-xl border text-sm transition-all duration-200 outline-none bg-slate-900 border-slate-700 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 text-white placeholder-slate-500 ${errors.email ? 'border-rose-500 focus:border-rose-500' : ''}`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Password</label>
                  <input
                    type="password"
                    {...register('password')}
                    placeholder="••••••••"
                    className={`w-full px-4 py-3 rounded-xl border text-sm transition-all duration-200 outline-none bg-slate-900 border-slate-700 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 text-white placeholder-slate-500 ${errors.password ? 'border-rose-500 focus:border-rose-500' : ''}`}
                  />
                  {errors.password && <p className="mt-1 text-xs text-rose-400">{errors.password.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-slate-950 transition-all duration-200 hover:opacity-90 active:scale-95 disabled:opacity-50 shadow-lg mt-2"
                  style={{ background: 'linear-gradient(135deg, #2dd4bf, #0d9488)' }}
                >
                  {loading ? (
                    <div className="w-5 h-5 rounded-full border-2 border-slate-950 border-t-transparent animate-spin" />
                  ) : (
                    'Authenticate Securely'
                  )}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="login-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12 flex flex-col items-center justify-center"
            >
              <div className="w-16 h-16 rounded-full bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 text-3xl mb-6">
                ✓
              </div>
              <h2 className="text-2xl font-extrabold text-white">Access Granted</h2>
              <p className="text-slate-400 text-sm mt-2 font-medium">Preparing Platform Admin Console...</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
