"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { Mail, CheckCircle2, AlertCircle } from "lucide-react";
import hospitalService from "@/lib/api/hospitalService";

const registerSchema = z.object({
  adminName: z.string().min(1, "Administrator name is required"),
  adminEmail: z.string().email("Please enter a valid email address"),
  adminPassword: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().min(1, "Hospital name is required"),
  location: z.string().min(1, "City and country are required (e.g. New Delhi, India)"),
  address: z.string().min(1, "Street address is required"),
  beds: z.preprocess(
    (val) => (val === "" ? undefined : Number(val)),
    z.number().int().nonnegative().optional()
  ),
  accreditation: z.string().optional(),
  successRate: z.preprocess(
    (val) => (val === "" ? undefined : Number(val)),
    z.number().min(0).max(100).optional()
  ),
  patientCountDomestic: z.preprocess(
    (val) => (val === "" ? undefined : Number(val)),
    z.number().int().nonnegative().optional()
  ),
  patientCountInternational: z.preprocess(
    (val) => (val === "" ? undefined : Number(val)),
    z.number().int().nonnegative().optional()
  ),
});

function OtpInput({ onComplete, disabled }) {
  const [values, setValues] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);

  const handleChange = (index, e) => {
    const val = e.target.value.replace(/\D/g, "").slice(-1);
    const newValues = [...values];
    newValues[index] = val;
    setValues(newValues);
    if (val && index < 5) inputRefs.current[index + 1]?.focus();
    if (newValues.every((v) => v !== "")) onComplete(newValues.join(""));
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !values[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    const newValues = [...values];
    pasted.split("").forEach((char, i) => {
      newValues[i] = char;
    });
    setValues(newValues);
    const lastFilled = Math.min(pasted.length, 5);
    inputRefs.current[lastFilled]?.focus();
    if (pasted.length === 6) onComplete(pasted);
  };

  return (
    <div className="flex gap-2 sm:gap-3 justify-center" onPaste={handlePaste}>
      {values.map((val, index) => (
        <input
          key={index}
          ref={(el) => (inputRefs.current[index] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={val}
          disabled={disabled}
          onChange={(e) => handleChange(index, e)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          className={`w-10 h-12 sm:w-12 sm:h-14 text-center text-lg sm:text-xl font-bold rounded-xl border-2 transition-colors outline-none bg-white tabular-nums ${
            val
              ? "border-primary-600 text-primary-800 bg-primary-50"
              : "border-gray-300 text-gray-900"
          } focus:border-primary-600 focus:ring-2 focus:ring-primary-100 disabled:opacity-50 disabled:cursor-not-allowed`}
        />
      ))}
    </div>
  );
}

function useCountdown(seconds) {
  const [timeLeft, setTimeLeft] = useState(seconds);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [isRunning, timeLeft]);

  const reset = useCallback(
    (newSeconds = seconds) => {
      setTimeLeft(newSeconds);
      setIsRunning(true);
    },
    [seconds]
  );

  return { timeLeft, isExpired: timeLeft <= 0, reset };
}

const STAGES = { FORM: "FORM", OTP: "OTP", SUCCESS: "SUCCESS" };

export default function RegisterHospitalPage() {
  const [stage, setStage] = useState(STAGES.FORM);
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const [registrationToken, setRegistrationToken] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const { timeLeft, isExpired, reset: resetCountdown } = useCountdown(60);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      adminName: "",
      adminEmail: "",
      adminPassword: "",
      name: "",
      location: "",
      address: "",
      beds: "",
      accreditation: "",
      successRate: "",
      patientCountDomestic: "",
      patientCountInternational: "",
    },
  });

  const onSubmitForm = async (data) => {
    setLoading(true);
    setServerError("");
    try {
      const res = await hospitalService.sendRegistrationOtp(data);
      setRegistrationToken(res.data.registrationToken);
      setAdminEmail(data.adminEmail);
      setStage(STAGES.OTP);
      resetCountdown(60);
    } catch (err) {
      setServerError(err.message || "Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const onOtpComplete = async (otp) => {
    setLoading(true);
    setServerError("");
    try {
      await hospitalService.verifyAndRegister({ registrationToken, otp });
      setStage(STAGES.SUCCESS);
    } catch (err) {
      setServerError(err.message || "Invalid or expired OTP. Please try again.");
      setLoading(false);
    }
  };

  const onResendOtp = async () => {
    if (!isExpired) return;
    setLoading(true);
    setServerError("");
    try {
      const data = getValues();
      const res = await hospitalService.sendRegistrationOtp(data);
      setRegistrationToken(res.data.registrationToken);
      resetCountdown(60);
    } catch (err) {
      setServerError(err.message || "Failed to resend OTP.");
    } finally {
      setLoading(false);
    }
  };

  const inputCls = (hasErr) =>
    `w-full px-3.5 py-2.5 rounded-lg border bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 ${
      hasErr
        ? "border-red-300 focus:ring-red-100"
        : "border-gray-300 focus:ring-primary-100 focus:border-primary-600"
    }`;

  return (
    <div className="min-h-[calc(100vh-100px)] bg-page-bg py-10 px-4 flex justify-center items-center">
      <div className="w-full max-w-4xl bg-white border border-gray-200 shadow-sm rounded-2xl p-6 sm:p-10">
        {stage === STAGES.FORM && (
          <div>
            <div className="text-center mb-8">
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary-800 bg-primary-50 px-3 py-1 rounded-md border border-primary-100">
                Hospital Partner Onboarding
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-3 tracking-tight">
                Register Your Hospital on MedScale
              </h1>
              <p className="text-gray-600 mt-1.5 text-sm max-w-lg mx-auto">
                Verify your facility details, list senior specialists, and connect with international patients.
              </p>
            </div>

            {serverError && (
              <div className="mb-6 p-3.5 bg-danger-bg border border-red-200 text-danger-text rounded-xl text-sm font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{serverError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-8">
              {/* Section 1 */}
              <div>
                <h2 className="text-base font-bold text-gray-900 border-b border-gray-200 pb-2 mb-4">
                  1. Administrator Account
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { label: "Admin Name", field: "adminName", type: "text", placeholder: "e.g. Dr. R. Verma" },
                    { label: "Admin Email", field: "adminEmail", type: "email", placeholder: "admin@hospital.com" },
                    { label: "Password", field: "adminPassword", type: "password", placeholder: "Min. 6 characters" },
                  ].map(({ label, field, type, placeholder }) => (
                    <div key={field}>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                        {label}
                      </label>
                      <input
                        type={type}
                        placeholder={placeholder}
                        {...register(field)}
                        className={inputCls(errors[field])}
                      />
                      {errors[field] && (
                        <p className="text-xs text-danger-text mt-1 font-medium">
                          {errors[field].message}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 2 */}
              <div>
                <h2 className="text-base font-bold text-gray-900 border-b border-gray-200 pb-2 mb-4">
                  2. Hospital Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { label: "Hospital Name", field: "name", placeholder: "e.g. Apollo Hospitals" },
                    { label: "Location (City, Country)", field: "location", placeholder: "e.g. Chennai, India" },
                  ].map(({ label, field, placeholder }) => (
                    <div key={field}>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                        {label}
                      </label>
                      <input
                        type="text"
                        placeholder={placeholder}
                        {...register(field)}
                        className={inputCls(errors[field])}
                      />
                      {errors[field] && (
                        <p className="text-xs text-danger-text mt-1 font-medium">
                          {errors[field].message}
                        </p>
                      )}
                    </div>
                  ))}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                      Street Address
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 21 Greams Lane, Thousand Lights"
                      {...register("address")}
                      className={inputCls(errors.address)}
                    />
                    {errors.address && (
                      <p className="text-xs text-danger-text mt-1 font-medium">
                        {errors.address.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Section 3 */}
              <div>
                <h2 className="text-base font-bold text-gray-900 border-b border-gray-200 pb-2 mb-4">
                  3. Capacity &amp; Outcomes (Optional)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                      Accreditations
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. JCI & NABH"
                      {...register("accreditation")}
                      className={inputCls(errors.accreditation)}
                    />
                  </div>

                  {[
                    { label: "Beds", field: "beds", placeholder: "1200", span: "md:col-span-1" },
                    { label: "Success Rate (%)", field: "successRate", placeholder: "98.4", span: "md:col-span-1" },
                    { label: "Domestic Patients", field: "patientCountDomestic", placeholder: "15000", span: "md:col-span-1" },
                    { label: "Intl Patients", field: "patientCountInternational", placeholder: "4200", span: "md:col-span-1" },
                  ].map(({ label, field, placeholder, span }) => (
                    <div key={field} className={span}>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                        {label}
                      </label>
                      <input
                        type="number"
                        placeholder={placeholder}
                        {...register(field)}
                        className={inputCls(errors[field])}
                      />
                      {errors[field] && (
                        <p className="text-xs text-danger-text mt-1 font-medium">
                          {errors[field].message}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-gray-200">
                <p className="text-xs text-gray-500">
                  Already registered?{" "}
                  <Link href="/login" className="font-semibold text-primary-700 hover:underline">
                    Sign in here
                  </Link>
                </p>
                <div className="flex gap-3 w-full sm:w-auto">
                  <Link
                    href="/"
                    className="flex-1 sm:flex-none text-center px-5 py-2.5 border border-gray-300 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </Link>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 sm:flex-none px-6 py-2.5 bg-primary-700 hover:bg-primary-800 text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending OTP...
                      </>
                    ) : (
                      "Continue →"
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {stage === STAGES.OTP && (
          <div className="max-w-md mx-auto text-center py-4">
            <div className="w-16 h-16 bg-primary-50 border border-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-5 text-primary-700">
              <Mail className="w-8 h-8" />
            </div>

            <h2 className="text-2xl font-bold text-gray-900">Verify Your Email</h2>
            <p className="text-gray-600 mt-2 text-sm leading-relaxed">
              We sent a 6-digit verification code to{" "}
              <strong className="text-gray-900 block mt-0.5">{adminEmail}</strong>
            </p>

            <div className="mt-7">
              <OtpInput onComplete={onOtpComplete} disabled={loading} />
            </div>

            {serverError && (
              <div className="mt-4 p-3 bg-danger-bg border border-red-200 text-danger-text rounded-xl text-sm font-medium flex items-center justify-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{serverError}</span>
              </div>
            )}

            {loading && (
              <div className="mt-5 flex items-center justify-center gap-2 text-sm text-primary-700 font-medium">
                <div className="w-4 h-4 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
                Verifying OTP...
              </div>
            )}

            <div className="mt-7 flex flex-col items-center gap-1.5">
              {!isExpired ? (
                <p className="text-sm text-gray-500">
                  Resend code in{" "}
                  <span className="text-primary-700 font-semibold tabular-nums">
                    0:{timeLeft.toString().padStart(2, "0")}
                  </span>
                </p>
              ) : (
                <button
                  type="button"
                  onClick={onResendOtp}
                  disabled={loading}
                  className="text-sm font-semibold text-primary-700 hover:underline disabled:opacity-50 cursor-pointer"
                >
                  Resend OTP
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setStage(STAGES.FORM);
                  setServerError("");
                }}
                className="text-xs text-gray-500 hover:text-gray-800 mt-1 cursor-pointer"
              >
                ← Back to registration form
              </button>
            </div>
          </div>
        )}

        {stage === STAGES.SUCCESS && (
          <div className="text-center py-8 max-w-md mx-auto space-y-4">
            <div className="w-16 h-16 bg-success-bg text-success-text rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Registration Complete</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              Your hospital profile has been submitted for MedScale verification. You can sign in to manage your doctors and profile.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <Link
                href="/"
                className="px-5 py-2.5 border border-gray-300 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50 transition-colors"
              >
                Home Page
              </Link>
              <Link
                href="/login"
                className="px-5 py-2.5 bg-primary-700 text-white text-sm font-semibold rounded-lg hover:bg-primary-800 transition-colors"
              >
                Sign In to Portal
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
