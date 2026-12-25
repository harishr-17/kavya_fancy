export function formatPrice(amount) {
  const num = Number(amount || 0);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

export function getDiscountPercent(price, originalPrice) {
  const p = Number(price);
  const o = Number(originalPrice);
  if (!o || o <= p) return 0;
  return Math.round(((o - p) / o) * 100);
}
