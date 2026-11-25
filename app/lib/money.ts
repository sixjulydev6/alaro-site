export type MoneyLike = {amount?: string | number | null; currencyCode?: string | null} | null | undefined;

/** ₹3,009 (Indian grouping, no paise when the amount is whole), as the static site showed prices. */
export function formatMoney(m: MoneyLike) {
  if (!m || m.amount == null || !m.currencyCode) return '';
  const n = Number(m.amount);
  const whole = Math.abs(n - Math.round(n)) < 0.005;
  return new Intl.NumberFormat(m.currencyCode === 'INR' ? 'en-IN' : 'en', {
    style: 'currency',
    currency: m.currencyCode,
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(n);
}

export const money = (amount: number, currencyCode: string) => ({amount: amount.toFixed(2), currencyCode});
