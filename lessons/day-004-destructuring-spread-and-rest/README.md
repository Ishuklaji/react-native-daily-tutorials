# Day 4: Modern JS: destructuring, spread and rest

Yesterday (Day 3) you learned `const`/`let`, arrow functions and template literals. Today we add the three features that make React Native code look the way it does: **destructuring**, **spread** and **rest**. You've already seen them without knowing it:

```js
const [done, setDone] = useState(0);         // array destructuring
const Badge = ({ text }) => <Text>{text}</Text>; // object destructuring in parameters
```

By the end of today you'll understand both lines completely, and you'll know the "copy then change" pattern that React state updates rely on.

## How to run today's examples

Same as yesterday: plain JavaScript files you run with Node, plus an `App.js` for your playground app.

```bash
cd lessons/day-004-destructuring-spread-and-rest
node 01-destructuring.js
node 02-spread.js
node 03-rest.js
```

Paste [`App.js`](App.js) into your playground app and run `npx expo start`.

## Key concepts

### 1. Destructuring: unpack values into variables

**Objects** are destructured **by name**:

```js
const user = { name: 'Ada', level: 3 };
const { name, level } = user;           // name = 'Ada', level = 3
const { level: userLevel } = user;      // rename: userLevel = 3
const { theme = 'light' } = user;       // default when the property is undefined
```

**Arrays** are destructured **by position**, and you choose the names:

```js
const [red, green, blue] = [255, 128, 0];
const [first, , third] = ['a', 'b', 'c']; // skip with an empty slot
[a, b] = [b, a];                           // swap two `let` variables
```

That's why `useState` returns an array: `useState(0)` gives back `[value, setter]`, and array destructuring lets *you* name them `[done, setDone]`, `[profile, setProfile]`, and so on.

**In function parameters**, destructuring is how React components read props:

```js
// Without destructuring
const Badge = (props) => <Text>{props.text}</Text>;
// With destructuring (what everyone writes)
const Badge = ({ text, color = 'blue' }) => <Text>{text}</Text>;
```

### 2. Spread `...`: unpack into something new

Spread copies the contents of an array or object into a **new** one:

```js
const fruits = ['apple', 'banana'];
const more = [...fruits, 'cherry'];        // ['apple', 'banana', 'cherry']

const base = { name: 'Ada', level: 1 };
const leveledUp = { ...base, level: 2 };   // later keys win
```

This is the heart of **immutable updates**. React decides whether to re-render by checking if state is a *new* value. If you mutate the old array/object in place, React may not notice. So instead of `tasks.push(x)` you write `setTasks([...tasks, x])`. You'll use this every day from Day 31 onward.

### 3. Rest `...`: collect the remaining values

Rest looks identical but does the opposite: it **gathers** leftover values.

```js
const sum = (...numbers) => numbers.reduce((a, b) => a + b, 0); // rest parameters
const [next, ...waiting] = ['Ada', 'Grace', 'Linus'];            // 'Ada' and ['Grace', 'Linus']
const { password, ...publicUser } = user;                        // everything except password
```

**How to tell them apart:** if the `...` is on the **left** of `=` or in a **parameter list**, it's rest (collecting). If it's on the **right** of `=`, inside `[ ]`/`{ }` you're building, or in a **function call**, it's spread (unpacking).

### Spread vs rest at a glance

| | Spread | Rest |
|---|---|---|
| Job | Unpack | Collect |
| Where | Right side, array/object literals, function calls | Left side of destructuring, function parameters |
| Example | `[...a, 4]`, `{ ...obj, x: 1 }`, `Math.max(...nums)` | `(...args) =>`, `const [a, ...others] = arr` |
| Position rule | Anywhere | Must be **last** |

## Code walkthrough

- [`01-destructuring.js`](01-destructuring.js): object and array destructuring, renaming, defaults (and why `null` doesn't trigger them), nested destructuring, swapping variables, a tiny fake `useState` to show where `[count, setCount]` comes from, and parameter destructuring with a `= {}` safety default.
- [`02-spread.js`](02-spread.js): copying and combining arrays and objects, why order matters (`{ level: 2, ...base }` vs `{ ...base, level: 2 }`), merging defaults with user settings, immutable add/toggle/remove for a task list, and the **shallow copy** gotcha with nested objects.
- [`03-rest.js`](03-rest.js): rest parameters, "first and the rest" with arrays, removing a key without mutating (`const { password, ...publicUser } = user`), and the "take some props, forward the rest" pattern used by wrapper components.
- [`App.js`](App.js): a small profile screen that uses all three:
  - `const [profile, setProfile] = useState(...)` is **array destructuring**.
  - `const { name, level, badges, stats: { xp, streak } } = profile` is **nested object destructuring**.
  - `const [latestBadge, ...olderBadges] = [...badges].reverse()` uses **spread** to copy (because `.reverse()` mutates!) and **rest** to split.
  - `handleEarnXp` updates `stats.xp` with **two levels of spread**, so no object is mutated.
  - `Label` destructures `title` and `value` (with a default), collects other props with `...textProps`, and forwards them with `{...textProps}`. That's how `numberOfLines={1}` reaches the real `<Text>`.

> The `setProfile((prev) => ({ ...prev, ... }))` form passes a function to the setter. It receives the latest state as `prev`. You'll learn exactly why that's safer on Day 32. Notice the **parentheses around the object** from Day 3's arrow-function rule.

## Common mistakes and tips

- **Destructuring `undefined` crashes.** `const { name } = undefined` throws `TypeError: Cannot destructure property 'name'`. In parameters, add a default: `({ name } = {}) =>`.
- **Defaults don't apply to `null`.** `const { a = 1 } = { a: null }` gives `a === null`. API data often contains `null`, so watch for it.
- **Renaming syntax looks backwards.** In `{ level: userLevel }`, `level` is the property and `userLevel` is the new variable. There is no variable named `level`.
- **Spread is shallow.** `{ ...profile }` copies the top level only; nested objects are still shared. Spread every level you change: `{ ...p, stats: { ...p.stats, xp: 10 } }`.
- **Order matters with object spread.** Properties written *after* the spread override it; properties *before* it can be overwritten.
- **Rest must be last.** `const [...all, last] = arr` is a `SyntaxError`.
- **Methods that mutate:** `push`, `pop`, `splice`, `sort`, `reverse` change the original array. In React state, copy first (`[...arr].sort()`) or use non-mutating alternatives.

## Exercises

1. **Destructure it:** given
   ```js
   const movie = { title: 'Inception', year: 2010, ratings: { imdb: 8.8 }, genres: ['sci-fi', 'thriller'] };
   ```
   in **one** destructuring statement, create the variables `title`, `imdb`, `mainGenre` (the first genre) and `director` (defaulting to `'Unknown'`). Log them with a template literal.
2. **Immutable updates:** start from `const cart = [{ id: 1, qty: 1 }, { id: 2, qty: 3 }]`. Without mutating `cart`, create `cart2` where item 2's `qty` is `4`, and `cart3` that adds `{ id: 3, qty: 1 }` at the start. Log `cart` at the end to prove it didn't change.
3. **Extend the app:** in `App.js`, add a "Rename" button that changes `name` to `'Grace'` using spread, and a `Label` for `"Total badges"`. Then write a `PrimaryButton` component that destructures `title` and collects the rest with `...buttonProps`, always sets `color="#1a56db"`, and forwards everything else (`onPress`, `disabled`) to `<Button>`.

**Tomorrow (Day 5):** Modern JS: array methods map, filter, reduce.
