# Day 5: Exercise solutions

Try the exercises on your own first, then compare.

| Exercise | File | How to run |
|---|---|---|
| 1. Grades report | [exercise-1.js](exercise-1.js) | `node solutions/exercise-1.js` |
| 2. Group and count | [exercise-2.js](exercise-2.js) | `node solutions/exercise-2.js` |
| 3. Extend the app | [App.js](App.js) | Paste into your playground's `App.js` |

## Notes on exercise 3

- **Quantity:** every item starts with `qty: 1`. The "+1" button uses the same `map` + spread pattern as `toggleItem`, changing only `qty`.
- **Total:** `reduce((sum, item) => sum + item.price * item.qty, 0)` over the items in the cart.
- **Clear cart:** `filter((item) => !item.inCart)` keeps only what is *not* in the cart, which removes everything that is.
- `cartCount` now counts units (`+ item.qty`) instead of rows, so "3 in cart" means three things in the bag.
