# Day 4: Exercise solutions

Try the exercises on your own first, then compare.

| Exercise | File | How to run |
|---|---|---|
| 1. Destructure it | [exercise-1.js](exercise-1.js) | `node solutions/exercise-1.js` |
| 2. Immutable updates | [exercise-2.js](exercise-2.js) | `node solutions/exercise-2.js` |
| 3. Extend the app | [App.js](App.js) | Paste into your playground's `App.js` |

## Notes on exercise 3

- **Rename** uses spread to copy the profile and replace only `name`:
  `setProfile((prev) => ({ ...prev, name: 'Grace' }))`.
- **PrimaryButton** destructures `title`, gathers everything else with `...buttonProps`, and spreads it onto `<Button>`.
  `color` is written **after** the spread, so it always wins even if someone passes a different color.
  Put it *before* the spread if you want callers to be able to override it.
