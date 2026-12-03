/**
 * Formats a numeric amount based on the given currency code.
 * 
 * @param {number|string} amount - The numeric value to format
 * @param {string} currencyCode - The ISO 4217 currency code (e.g. 'USD', 'INR', 'EUR')
 * @returns {string} - The localized, formatted currency string
 */
export function formatCurrency(amount, currencyCode = 'INR') {
  if (amount == null || isNaN(amount)) return '—';

  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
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
