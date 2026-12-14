// utils/formatPrice.js: a module with a DEFAULT export.
// A file can have at most ONE default export. It's the module's
// "main thing", and the importer chooses whatever name they like for it.

export default function formatPrice(amount, currency = '$') {
  return `${currency}${amount.toFixed(2)}`;
}

// A file can have a default export AND named exports at the same time.
export const formatPercent = (fraction) => `${Math.round(fraction * 100)}%`;
