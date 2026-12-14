// utils/index.js: a "barrel" file.
// It re-exports things from other modules so callers can write
//   import { add, formatPrice } from './utils/index.js';
// instead of importing from three different files.

export { add, multiply, withTax, TAX_RATE } from './math.js';

// Re-export a DEFAULT export under a name (default -> named).
export { default as formatPrice, formatPercent } from './formatPrice.js';

// Re-export everything named from counter.js.
export * from './counter.js';
