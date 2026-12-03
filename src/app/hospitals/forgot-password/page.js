"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { Lock, Mail, AlertCircle } from "lucide-react";
import hospitalService from "@/lib/api/hospitalService";

const forgotSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setServerError("");
    try {
      await hospitalService.forgotPassword(data.email);
      setSubmitted(true);
    } catch (err) {
      setServerError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-100px)] bg-page-bg py-12 px-4 flex justify-center items-center">
      <div className="w-full max-w-md bg-white border border-gray-200 shadow-sm rounded-2xl p-6 sm:p-8">
        {!submitted ? (
          <div>
            <div className="text-center mb-7">
              <div className="w-14 h-14 bg-primary-50 border border-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-primary-700">
                <Lock className="w-6 h-6" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                Forgot Password?
              </h1>
              <p className="text-gray-600 mt-1.5 text-sm leading-relaxed">
                Enter your registered hospital email and we&apos;ll send a secure reset link.
              </p>
            </div>

            {serverError && (
              <div className="mb-5 p-3.5 bg-danger-bg border border-red-200 text-danger-text rounded-xl text-sm font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{serverError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="admin@hospital.com"
                  {...register("email")}
                  className={`w-full px-3.5 py-2.5 rounded-lg border bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 ${
                    errors.email
                      ? "border-red-300 focus:ring-red-100"
                      : "border-gray-300 focus:ring-primary-100 focus:border-primary-600"
                  }`}
                />
                {errors.email && (
                  <p className="text-xs text-danger-text mt-1 font-medium">{errors.email.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-primary-700 hover:bg-primary-800 text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending Reset Link...
                  </>
                ) : (
                  "Send Reset Link →"
                )}
              </button>
            </form>

            <div className="text-center mt-6 pt-5 border-t border-gray-100">
              <Link href="/login" className="text-sm font-semibold text-gray-600 hover:text-gray-900">
                ← Back to Login
              </Link>
            </div>
          </div>
        ) : (
          <div className="text-center py-6 space-y-3">
            <div className="w-16 h-16 bg-success-bg text-success-text rounded-full flex items-center justify-center mx-auto">
              <Mail className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Check Your Email</h2>
            <p className="text-gray-600 text-sm max-w-xs mx-auto leading-relaxed">
              A secure password reset link has been sent to your email. The link expires in{" "}
              <strong>15 minutes</strong>.
            </p>
            <div className="pt-3">
              <Link
                href="/login"
                className="inline-block px-6 py-2.5 bg-primary-700 text-white text-sm font-semibold rounded-lg hover:bg-primary-800 transition-colors"
              >
                Back to Login
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
