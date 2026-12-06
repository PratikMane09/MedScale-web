"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  COUNTRY_CURRENCIES,
  FALLBACK_RATES_FROM_INR,
  convertFromINR,
  formatCurrency,
} from "@/lib/utils/currency";

const CurrencyContext = createContext(null);

const STORAGE_KEY_CURRENCY = "medscale_currency";
const STORAGE_KEY_RATES = "medscale_fx_rates";
const RATES_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

function getCountryFromCookie() {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(/(?:^|;\s*)medscale_country=([^;]+)/);
  return match ? decodeURIComponent(match[1]).toUpperCase() : null;
}

export function CurrencyProvider({ children }) {
  const [country, setCountry] = useState("IN");
  const [currency, setCurrency] = useState("INR");
  const [rates, setRates] = useState(FALLBACK_RATES_FROM_INR);

  // Initialize country/currency from localStorage or edge-detected cookie
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CURRENCY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.currency && parsed?.country) {
          setCountry(parsed.country);
          setCurrency(parsed.currency);
          return;
        }
      }

      const detectedCountry = getCountryFromCookie();
      if (detectedCountry) {
        const match = COUNTRY_CURRENCIES.find((c) => c.country === detectedCountry);
        if (match) {
          setCountry(match.country);
          setCurrency(match.currency);
        }
      }
    } catch {
      // Ignore storage/cookie errors
    }
  }, []);

  // Fetch & cache live exchange rates relative to INR
  useEffect(() => {
    let cancelled = false;

    async function loadRates() {
      try {
        const cachedRaw = localStorage.getItem(STORAGE_KEY_RATES);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (cached?.rates && cached?.timestamp && Date.now() - cached.timestamp < RATES_TTL_MS) {
            if (!cancelled) setRates({ ...FALLBACK_RATES_FROM_INR, ...cached.rates });
            return;
          }
        }
      } catch {
        // Ignore cache read error
      }

      try {
        const res = await fetch("https://open.er-api.com/v6/latest/INR");
        if (!res.ok) return;
        const data = await res.json();
        if (data?.result === "success" && data?.rates) {
          const merged = { ...FALLBACK_RATES_FROM_INR, ...data.rates, INR: 1 };
          if (!cancelled) setRates(merged);
          try {
            localStorage.setItem(
              STORAGE_KEY_RATES,
              JSON.stringify({ timestamp: Date.now(), rates: data.rates })
            );
          } catch {
            // Ignore cache write error
          }
        }
      } catch {
        // Keep fallback rates on network error
      }
    }

    loadRates();
    return () => {
      cancelled = true;
    };
  }, []);

  const setCountryOrCurrency = useCallback((countryCode) => {
    const match = COUNTRY_CURRENCIES.find(
      (c) => c.country === countryCode || c.currency === countryCode
    );
    if (!match) return;
    setCountry(match.country);
    setCurrency(match.currency);
    try {
      localStorage.setItem(
        STORAGE_KEY_CURRENCY,
        JSON.stringify({ country: match.country, currency: match.currency })
      );
    } catch {
      // Ignore storage error
    }
  }, []);

  const convertPrice = useCallback(
    (amountInInr) => convertFromINR(amountInInr, currency, rates),
    [currency, rates]
  );

  const formatPrice = useCallback(
    (amountInInr) => {
      const converted = convertFromINR(amountInInr, currency, rates);
      return formatCurrency(converted, currency);
    },
    [currency, rates]
  );

  const formatUsdPrice = useCallback(
    (amountInUsd) => {
      if (amountInUsd == null || isNaN(amountInUsd)) return "—";
      const usdRate = rates?.USD ?? FALLBACK_RATES_FROM_INR.USD;
      const amountInInr = Number(amountInUsd) / usdRate;
      const converted = convertFromINR(amountInInr, currency, rates);
      return formatCurrency(converted, currency);
    },
    [currency, rates]
  );

  return (
    <CurrencyContext.Provider
      value={{
        country,
        currency,
        rates,
        setCountryOrCurrency,
        convertPrice,
        formatPrice,
        formatUsdPrice,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function UsdPrice({ value }) {
  const { formatUsdPrice } = useCurrency();
  const str = String(value ?? "");
  if (!/\$\d/.test(str)) return <>{str}</>;
  const converted = str.replace(/\$[\d,]+(?:\.\d+)?/g, (match) => {
    const num = Number(match.replace(/[^0-9.]/g, ""));
    return isNaN(num) ? match : formatUsdPrice(num);
  });
  return <>{converted}</>;
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    return {
      country: "IN",
      currency: "INR",
      rates: FALLBACK_RATES_FROM_INR,
      setCountryOrCurrency: () => {},
      convertPrice: (v) => v,
      formatPrice: (v) => formatCurrency(v, "INR"),
      formatUsdPrice: (v) => formatCurrency(v, "USD"),
    };
  }
  return ctx;
}
