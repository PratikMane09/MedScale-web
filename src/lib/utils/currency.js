/**
 * Supported countries and their default currencies.
 */
export const COUNTRY_CURRENCIES = [
  { country: "IN", name: "India", flag: "🇮🇳", currency: "INR", symbol: "₹" },
  { country: "US", name: "United States", flag: "🇺🇸", currency: "USD", symbol: "$" },
  { country: "AE", name: "UAE", flag: "🇦🇪", currency: "AED", symbol: "AED" },
  { country: "GB", name: "United Kingdom", flag: "🇬🇧", currency: "GBP", symbol: "£" },
  { country: "EU", name: "Europe", flag: "🇪🇺", currency: "EUR", symbol: "€" },
  { country: "SA", name: "Saudi Arabia", flag: "🇸🇦", currency: "SAR", symbol: "SAR" },
  { country: "NG", name: "Nigeria", flag: "🇳🇬", currency: "NGN", symbol: "₦" },
  { country: "BD", name: "Bangladesh", flag: "🇧🇩", currency: "BDT", symbol: "৳" },
];

/**
 * Static fallback exchange rates relative to 1 INR.
 * Used when live rates are still loading or offline.
 */
export const FALLBACK_RATES_FROM_INR = {
  INR: 1,
  USD: 0.012,
  AED: 0.044,
  GBP: 0.0094,
  EUR: 0.011,
  SAR: 0.045,
  NGN: 18.5,
  BDT: 1.43,
};

/**
 * Converts an amount in base INR to the target currency using the provided rates map.
 *
 * @param {number|string} amountInInr
 * @param {string} targetCurrency
 * @param {Record<string, number>} rates
 * @returns {number|null}
 */
export function convertFromINR(
  amountInInr,
  targetCurrency = "INR",
  rates = FALLBACK_RATES_FROM_INR
) {
  if (amountInInr == null || isNaN(amountInInr)) return null;
  const numeric = Number(amountInInr);
  const code = targetCurrency.toUpperCase();
  if (code === "INR") return numeric;
  const rate = rates?.[code] ?? FALLBACK_RATES_FROM_INR[code] ?? 1;
  return numeric * rate;
}

/**
 * Formats a numeric amount based on the given currency code.
 *
 * @param {number|string} amount - The numeric value to format
 * @param {string} currencyCode - The ISO 4217 currency code (e.g. 'USD', 'INR', 'EUR')
 * @returns {string} - The localized, formatted currency string
 */
export function formatCurrency(amount, currencyCode = "INR") {
  if (amount == null || isNaN(amount)) return "—";

  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currencyCode.toUpperCase(),
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(Number(amount));
  } catch (err) {
    // Fallback if the currency code is invalid or Intl fails
    console.warn(`Formatting error for currency ${currencyCode}:`, err);
    return `${currencyCode.toUpperCase()} ${Number(amount).toFixed(2)}`;
  }
}
