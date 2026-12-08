"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HeartPulse,
  Globe2,
  Menu,
  X,
  LayoutDashboard,
  Stethoscope,
  LogOut,
  ChevronDown,
  Building2,
  Phone,
  MessageCircle,
  FileUp,
} from "lucide-react";
import adminService from "@/lib/api/adminService";
import hospitalService from "@/lib/api/hospitalService";
import { useConsultation } from "@/components/patient/ConsultationProvider";
import { useCurrency } from "@/components/patient/CurrencyProvider";
import { COUNTRY_CURRENCIES } from "@/lib/utils/currency";

function useAuthSession(pathname) {
  const [session, setSession] = useState(null);
  const [type, setType] = useState(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    try {
      const adminStored = localStorage.getItem("medscale_admin");
      if (adminStored) {
        setSession(JSON.parse(adminStored));
        setType("admin");
      } else {
        const hospitalStored = localStorage.getItem("medscale_hospital");
        if (hospitalStored) {
          setSession(JSON.parse(hospitalStored));
          setType("hospital");
        } else {
          setSession(null);
          setType(null);
        }
      }
    } catch {
      setSession(null);
      setType(null);
    }
    setChecked(true);
  }, [pathname]);

  const logout = async () => {
    try {
      if (type === "admin") {
        await adminService.logoutAdmin();
      } else {
        await hospitalService.logoutHospital();
      }
    } catch (e) {
      console.error("Logout failed:", e);
    } finally {
      localStorage.removeItem("medscale_auth_token");
      if (type === "admin") {
        localStorage.removeItem("medscale_admin");
        window.location.href = "/admin/login";
      } else {
        localStorage.removeItem("medscale_hospital");
        window.location.href = "/login";
      }
    }
  };

  return { session, type, checked, logout };
}

const PUBLIC_NAV = [
  { href: "/treatments", label: "Treatments" },
  { href: "/hospitals", label: "Hospitals" },
  { href: "/doctors", label: "Doctors" },
  { href: "/#cost-comparison", label: "Cost Estimates" },
  { href: "/#how-it-works", label: "How It Works" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [adminMenuOpen, setAdminMenuOpen] = useState(false);
  const pathname = usePathname();
  const { openConsultation } = useConsultation();
  const { country, setCountryOrCurrency } = useCurrency();

  const { session, type, checked, logout } = useAuthSession(pathname);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setAdminMenuOpen(false);
  }, [pathname]);

  let adminName = "Admin";
  let hospitalName = "Your Hospital";
  let adminLinks = [];

  if (type === "hospital") {
    adminName = session?.admin?.name || "Admin";
    hospitalName = session?.hospital?.name || "Your Hospital";
    adminLinks = [
      { href: "/hospitals/dashboard", label: "Overview", icon: LayoutDashboard },
      { href: "/hospitals/dashboard/doctors", label: "Doctors", icon: Stethoscope },
      { href: "/hospitals/dashboard/profile", label: "Hospital Profile", icon: Building2 },
    ];
  } else if (type === "admin") {
    adminName = session?.user?.name || session?.admin?.name || "Super Admin";
    hospitalName = "MedScale Platform";
    adminLinks = [{ href: "/admin/dashboard", label: "Platform Console", icon: LayoutDashboard }];
  }

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* ── Top Utility Bar (Patient Helpline + Partner Links) ── */}
      {!(checked && session) && (
        <div className="bg-primary-900 text-primary-100 text-xs border-b border-primary-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 sm:gap-6 truncate">
              <a
                href="tel:+919876543210"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-primary-300" />
                <span>24/7 Patient Care: +91 98765 43210</span>
              </a>
              <span className="hidden md:inline text-primary-700">|</span>
              <button
                type="button"
                onClick={() => openConsultation({ subject: "Request a Callback on WhatsApp" })}
                className="hidden md:inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>WhatsApp Medical Desk</span>
              </button>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="hidden sm:flex items-center gap-3">
                <Link href="/login" className="hover:text-white transition-colors">
                  Hospital Login
                </Link>
                <span className="text-primary-700">·</span>
                <Link href="/hospitals/register" className="hover:text-white transition-colors">
                  List Your Hospital
                </Link>
              </div>
              <div className="flex items-center gap-1.5 border-l border-primary-800 pl-3 text-primary-200">
                <Globe2 className="w-3.5 h-3.5 text-primary-300" />
                <span className="font-medium">EN · 100+ Languages</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Main Navigation Bar ── */}
      <div
        className={`bg-white transition-shadow duration-200 border-b border-gray-200 ${
          isScrolled ? "shadow-md" : "shadow-none"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Logo */}
          <Link
            href={session ? (type === "admin" ? "/admin/dashboard" : "/hospitals/dashboard") : "/"}
            className="flex items-center gap-2.5 shrink-0"
          >
            <div className="w-9 h-9 rounded-lg bg-primary-700 text-white flex items-center justify-center">
              <HeartPulse className="w-5 h-5" strokeWidth={2.2} />
            </div>
            <div className="leading-none">
              <span className="text-lg font-bold text-gray-900 tracking-tight block">
                MedScale
              </span>
              <span className="text-xs font-medium text-gray-500 block mt-0.5">
                Medical Travel & Care
              </span>
            </div>
          </Link>

          {/* Authenticated Console Bar */}
          {checked && session ? (
            <>
              <nav className="hidden md:flex items-center gap-1">
                {adminLinks.map(({ href, label, icon: Icon }) => {
                  const active = pathname === href;
                  return (
                    <Link
                      key={href}
                      href={href}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        active
                          ? "bg-primary-50 text-primary-800"
                          : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {label}
                    </Link>
                  );
                })}
              </nav>

              <div className="hidden md:flex items-center gap-3 relative">
                <button
                  type="button"
                  onClick={() => setAdminMenuOpen((p) => !p)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 hover:border-gray-300 bg-gray-50 hover:bg-white transition-colors cursor-pointer"
                >
                  <div className="w-7 h-7 rounded-full bg-primary-700 text-white flex items-center justify-center text-xs font-semibold">
                    {adminName[0]?.toUpperCase()}
                  </div>
                  <div className="text-left hidden lg:block">
                    <p className="text-xs font-semibold text-gray-900 leading-none">{adminName}</p>
                    <p className="text-xs text-gray-500 leading-none mt-0.5 truncate max-w-32">
                      {hospitalName}
                    </p>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-500 transition-transform ${
                      adminMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {adminMenuOpen && (
                  <div className="absolute top-full right-0 mt-2 w-52 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-xs font-semibold text-gray-900">{adminName}</p>
                      <p className="text-xs text-gray-500 mt-0.5 truncate">{hospitalName}</p>
                    </div>
                    <div className="p-1">
                      {adminLinks.map(({ href, label, icon: Icon }) => (
                        <Link
                          key={href}
                          href={href}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50 font-medium"
                        >
                          <Icon className="w-4 h-4 text-gray-500" />
                          {label}
                        </Link>
                      ))}
                    </div>
                    <div className="p-1 border-t border-gray-100">
                      <button
                        type="button"
                        onClick={logout}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-red-700 hover:bg-red-50 font-medium cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            /* Public Patient Navigation */
            <>
              <nav className="hidden xl:flex items-center gap-6" aria-label="Main navigation">
                {PUBLIC_NAV.map(({ href, label }) => {
                  const isActive = pathname === href;
                  return (
                    <Link
                      key={href}
                      href={href}
                      className={`nav-link whitespace-nowrap ${
                        isActive ? "text-primary-700 font-semibold" : ""
                      }`}
                    >
                      {label}
                    </Link>
                  );
                })}
              </nav>

              <div className="hidden md:flex items-center gap-2 shrink-0">
                <select
                  aria-label="Select country and currency"
                  value={country}
                  onChange={(e) => setCountryOrCurrency(e.target.value)}
                  className="px-2 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 text-xs font-semibold transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {COUNTRY_CURRENCIES.map((item) => (
                    <option key={item.country} value={item.country}>
                      {item.flag} {item.currency} ({item.symbol})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => openConsultation({ subject: "Upload Medical Reports for Review" })}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 text-sm font-medium transition-colors cursor-pointer"
                >
                  <FileUp className="w-4 h-4 text-primary-700" />
                  <span>Send Reports</span>
                </button>
                <button
                  type="button"
                  onClick={() => openConsultation({ subject: "Get Free Treatment Cost Estimate" })}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent-600 hover:bg-accent-700 text-white text-sm font-semibold transition-colors shadow-xs cursor-pointer"
                >
                  Get Free Quote
                </button>
              </div>
            </>
          )}

          {/* Mobile Actions + Menu Toggle */}
          <div className="xl:hidden flex items-center gap-1.5 sm:gap-2 shrink-0">
            <select
              aria-label="Select country and currency"
              value={country}
              onChange={(e) => setCountryOrCurrency(e.target.value)}
              className="md:hidden px-1.5 py-1.5 rounded-lg border border-gray-300 bg-white text-gray-800 text-[11px] font-semibold cursor-pointer max-w-[78px]"
            >
              {COUNTRY_CURRENCIES.map((item) => (
                <option key={item.country} value={item.country}>
                  {item.flag} {item.currency}
                </option>
              ))}
            </select>
            {!(checked && session) && (
              <button
                type="button"
                onClick={() => openConsultation({ subject: "Get Free Treatment Cost Estimate" })}
                className="hidden sm:inline-flex md:hidden px-2.5 py-1.5 rounded-lg bg-accent-600 hover:bg-accent-700 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Get Quote
              </button>
            )}
            <button
              type="button"
              className="p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-gray-200 px-4 py-4 shadow-lg">
          <div className="flex flex-col gap-2">
            {checked && session ? (
              <>
                {adminLinks.map(({ href, label, icon: Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-800 hover:bg-gray-50"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Icon className="w-4 h-4 text-gray-500" />
                    {label}
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-red-700 text-left"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                {PUBLIC_NAV.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className="px-3 py-2 rounded-lg text-sm font-medium text-gray-800 hover:bg-gray-50"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {label}
                  </Link>
                ))}
                <div className="h-px bg-gray-200 my-1" />
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <Link
                    href="/login"
                    className="py-2.5 text-center rounded-lg border border-gray-300 text-gray-800 text-xs font-semibold"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Hospital Login
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openConsultation({ subject: "Get Free Treatment Cost Estimate" });
                    }}
                    className="py-2.5 text-center rounded-lg bg-accent-600 text-white text-xs font-semibold"
                  >
                    Get Free Quote
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
