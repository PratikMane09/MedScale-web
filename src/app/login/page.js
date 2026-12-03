"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import * as z from "zod";
import Link from "next/link";
import { CheckCircle2, AlertCircle } from "lucide-react";
import hospitalService from "@/lib/api/hospitalService";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export default function LoginHospitalPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setServerError("");
    try {
      const res = await hospitalService.loginHospital(data);
      if (res?.data) {
        localStorage.setItem("medscale_hospital", JSON.stringify(res.data));
        if (res.data.token) {
          localStorage.setItem("medscale_auth_token", res.data.token);
        }
      }
      setSuccess(true);
      setTimeout(() => router.push("/hospitals/dashboard"), 800);
    } catch (err) {
      setServerError(err.message || "Invalid credentials. Please verify and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-100px)] bg-page-bg py-12 px-4 flex justify-center items-center">
      <div className="w-full max-w-md bg-white border border-gray-200 shadow-sm rounded-2xl p-6 sm:p-8">
        {!success ? (
          <div>
            <div className="text-center mb-7">
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary-800 bg-primary-50 px-3 py-1 rounded-md border border-primary-100">
                Hospital Partner Portal
              </span>
              <h1 className="text-2xl font-bold text-gray-900 mt-3 tracking-tight">
                Hospital Sign In
              </h1>
              <p className="text-gray-600 mt-1.5 text-sm">
                Access your MedScale hospital profile and specialist roster.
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

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Password
                  </label>
                  <Link
                    href="/hospitals/forgot-password"
                    className="text-xs font-semibold text-primary-700 hover:text-primary-800"
                  >
                    Forgot Password?
                  </Link>
                </div>
                <input
                  type="password"
                  placeholder="••••••••"
                  {...register("password")}
                  className={`w-full px-3.5 py-2.5 rounded-lg border bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 ${
                    errors.password
                      ? "border-red-300 focus:ring-red-100"
                      : "border-gray-300 focus:ring-primary-100 focus:border-primary-600"
                  }`}
                />
                {errors.password && (
                  <p className="text-xs text-danger-text mt-1 font-medium">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 px-6 py-3 bg-primary-700 hover:bg-primary-800 text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            <div className="text-center mt-6 pt-5 border-t border-gray-100 text-sm text-gray-600">
              New hospital partner?{" "}
              <Link
                href="/hospitals/register"
                className="font-semibold text-primary-700 hover:text-primary-800"
              >
                Register Hospital
              </Link>
            </div>
          </div>
        ) : (
          <div className="text-center py-6 space-y-3">
            <div className="w-14 h-14 bg-success-bg text-success-text rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Authentication Successful</h2>
            <p className="text-gray-600 text-sm">Loading Hospital Dashboard...</p>
            <div className="pt-2">
              <Link
                href="/hospitals/dashboard"
                className="inline-block px-5 py-2.5 bg-primary-700 text-white text-sm font-semibold rounded-lg hover:bg-primary-800 transition-colors"
              >
                Open Dashboard
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
