"use client";

import React, { useState, useEffect } from "react";
import { Globe, ArrowUpRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContextBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show banner after scrolling down 500px, but not if dismissed
      if (window.scrollY > 500 && !isDismissed) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDismissed]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 150, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 150, opacity: 0 }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
          className="fixed bottom-6 left-0 right-0 z-40 px-4 pointer-events-none"
        >
          <div className="max-w-5xl mx-auto pointer-events-auto">
            <div className="bg-primary-900/95 backdrop-blur-xl border border-primary-700/50 rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl relative">
              
              <button 
                onClick={() => setIsDismissed(true)}
                className="absolute top-2 right-2 p-1 text-primary-300 hover:text-white transition-colors"
                aria-label="Dismiss banner"
              >
                <X size={16} />
              </button>

              <div className="flex-1 flex flex-col items-center sm:items-start text-center sm:text-left">
                <div className="flex items-center gap-2 text-primary-100 font-medium text-xs mb-2 bg-primary-800/50 px-2 py-1 rounded-md">
                  <Globe size={12} />
                  <span>Global Healthcare Network</span>
                </div>
                <h3 className="text-lg font-bold text-white leading-tight">
                  Ready to experience cross-border care with absolute safety?
                </h3>
                <p className="text-primary-200 text-sm mt-1">
                  Join patients from 15+ countries coordinating surgeries with verified Indian networks.
                </p>
              </div>

              <div className="shrink-0 w-full sm:w-auto">
                <button
                  onClick={scrollToTop}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-white text-primary-900 rounded-xl font-bold text-sm hover:bg-gray-100 transition-all shadow-xl shadow-white/10"
                >
                  <span>Begin AI Clinical Triage</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>

            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
