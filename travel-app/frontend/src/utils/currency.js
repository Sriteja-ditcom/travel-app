export function convertPrice(usdPrice, rates, currencyCode) {
  if (!usdPrice || !rates || !currencyCode) return usdPrice || 0;
  const rate = rates[currencyCode] ?? 1;
  return usdPrice * rate;
}

export function formatPrice(amount, currency) {
  if (!currency || amount == null) return `$${amount ?? 0}`;
  try {
    return new Intl.NumberFormat('en', {
      style: 'currency',
      currency: currency.code,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Math.round(amount));
  } catch {
    return `${currency.symbol}${Math.round(amount).toLocaleString()}`;
  }
}

export function formatPriceFromUSD(usdPrice, rates, currency) {
  if (!currency) return `$${Math.round(usdPrice ?? 0).toLocaleString()}`;
  const converted = convertPrice(usdPrice, rates, currency.code);
  return formatPrice(converted, currency);
}
