"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/data/home.data";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-md shadow-slate-200/60 border-b border-slate-100 py-3"
          : "bg-white/80 backdrop-blur-md border-b border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* ── Logo ── */}
        <Link href="/" className="flex items-center gap-3 group" aria-label="MedScale home">
          <div className="relative">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center shadow-lg shadow-primary-600/30 group-hover:shadow-primary-600/50 transition-shadow duration-300">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white animate-pulse" />
          </div>
          <div>
            <span className="text-xl font-extrabold text-gradient-primary block leading-tight tracking-tight">
              MedScale
            </span>
            <span className="text-[10px] font-medium text-gray-500 leading-none tracking-wide uppercase">
              Global Health Platform
            </span>
          </div>
        </Link>

        {/* ── Desktop Nav ── */}
        <div className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="nav-link text-sm font-semibold"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* ── Desktop Actions ── */}
        <div className="hidden lg:flex items-center gap-3">
          <Button variant="ghost" className="text-gray-700 hover:text-primary-600 px-4">
            Sign In
          </Button>
          <Button id="nav-cta-btn">
            Free Consultation
          </Button>
        </div>

        {/* ── Mobile Hamburger ── */}
        <button
          id="mobile-menu-btn"
          className="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors text-gray-700"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* ── Mobile Menu ── */}
      {menuOpen && (
        <div className="lg:hidden mx-4 mt-2 rounded-2xl bg-white border border-gray-100 shadow-xl p-5">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-sm font-semibold text-gray-700 hover:text-primary-600 transition-colors py-1"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            <div className="h-px bg-gray-100 my-1" />
            <Button className="w-full py-3 h-auto">
              Free Consultation
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
