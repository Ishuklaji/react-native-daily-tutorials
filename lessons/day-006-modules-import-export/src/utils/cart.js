// src/utils/cart.js
// Pure helper functions (no React, no UI) as NAMED exports.
// Because they don't import react-native, you could even test them with Node.
//
// The cart is an object of { [productId]: quantity }, e.g. { p1: 2, p3: 1 }.

export const TAX_RATE = 0.2;

// Return a NEW cart with one more of `id` (spread from Day 4, never mutate).
export const addToCart = (cart, id) => ({ ...cart, [id]: (cart[id] ?? 0) + 1 });

// Return a NEW cart with one less of `id`; drop the key when it reaches 0.
export const removeFromCart = (cart, id) => {
  const { [id]: current = 0, ...rest } = cart; // destructuring + rest (Day 4)
  return current > 1 ? { ...rest, [id]: current - 1 } : rest;
};

// reduce (Day 5) over the cart's entries to get the subtotal.
export const cartSubtotal = (cart, products) =>
  Object.entries(cart).reduce((sum, [id, qty]) => {
    const product = products.find((p) => p.id === id);
    return sum + (product ? product.price * qty : 0);
  }, 0);

export const cartItemCount = (cart) =>
  Object.values(cart).reduce((count, qty) => count + qty, 0);

export const formatPrice = (amount) => `$${amount.toFixed(2)}`;
