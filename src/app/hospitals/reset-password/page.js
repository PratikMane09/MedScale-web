"use client";

import React, { useState, Suspense } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { KeyRound, AlertTriangle, CheckCircle2, AlertCircle } from "lucide-react";
import hospitalService from "@/lib/api/hospitalService";

const resetSchema = z
  .object({
    newPassword: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Please confirm your password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const userId = searchParams.get("id");

  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(resetSchema),
    defaultValues: { newPassword: "", confirmPassword: "" },
  });

  const isInvalidLink = !token || !userId;

  const onSubmit = async (data) => {
    setLoading(true);
    setServerError("");
    try {
      await hospitalService.resetPassword({ token, userId, newPassword: data.newPassword });
      setSuccess(true);
    } catch (err) {
      setServerError(err.message || "Failed to reset password. The link may have expired.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-100px)] bg-page-bg py-12 px-4 flex justify-center items-center">
      <div className="w-full max-w-md bg-white border border-gray-200 shadow-sm rounded-2xl p-6 sm:p-8">
        {isInvalidLink ? (
          <div className="text-center py-4 space-y-3">
            <div className="w-14 h-14 bg-warning-bg text-warning-text rounded-full flex items-center justify-center mx-auto">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Invalid Reset Link</h2>
            <p className="text-gray-600 text-sm">
              This password reset link appears to be broken or has expired. Please request a new one.
            </p>
            <div className="pt-2">
              <Link
                href="/hospitals/forgot-password"
                className="inline-block px-5 py-2.5 bg-primary-700 text-white text-sm font-semibold rounded-lg hover:bg-primary-800 transition-colors"
              >
                Request New Link
              </Link>
            </div>
          </div>
        ) : !success ? (
          <div>
            <div className="text-center mb-7">
              <div className="w-14 h-14 bg-primary-50 border border-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-primary-700">
                <KeyRound className="w-6 h-6" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Set New Password</h1>
              <p className="text-gray-600 mt-1.5 text-sm">
                Choose a strong password for your MedScale hospital account.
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
                  New Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  {...register("newPassword")}
                  className={`w-full px-3.5 py-2.5 rounded-lg border bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 ${
                    errors.newPassword
                      ? "border-red-300 focus:ring-red-100"
                      : "border-gray-300 focus:ring-primary-100 focus:border-primary-600"
                  }`}
                />
                {errors.newPassword && (
                  <p className="text-xs text-danger-text mt-1 font-medium">
                    {errors.newPassword.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Confirm Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  {...register("confirmPassword")}
                  className={`w-full px-3.5 py-2.5 rounded-lg border bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 ${
                    errors.confirmPassword
                      ? "border-red-300 focus:ring-red-100"
                      : "border-gray-300 focus:ring-primary-100 focus:border-primary-600"
                  }`}
                />
                {errors.confirmPassword && (
                  <p className="text-xs text-danger-text mt-1 font-medium">
                    {errors.confirmPassword.message}
                  </p>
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
                    Updating Password...
                  </>
                ) : (
                  "Update Password"
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-3">
            <div className="w-16 h-16 bg-success-bg text-success-text rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Password Updated</h2>
            <p className="text-gray-600 text-sm max-w-xs mx-auto leading-relaxed">
              Your password has been updated. You can now sign in with your new credentials.
            </p>
            <div className="pt-3">
              <Link
                href="/login"
                className="inline-block px-6 py-2.5 bg-primary-700 text-white text-sm font-semibold rounded-lg hover:bg-primary-800 transition-colors"
              >
                Sign In →
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-page-bg">
          <div className="w-6 h-6 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ResetPasswordForm />
    </Suspense>
  );
}
