# Day 5: Modern JS: array methods map, filter, reduce

Yesterday (Day 4) you learned destructuring, spread and rest, and the "copy then change" idea behind React state updates. Today you'll learn the three array methods that do most of the heavy lifting in React Native apps: **`map`**, **`filter`** and **`reduce`**.

Why do they matter so much? Because in React you almost never write `for` loops to build your UI. Instead you:

```js
{tasks.map((task) => <Text key={task.id}>{task.title}</Text>)}   // render a list
setTasks(tasks.filter((t) => t.id !== id));                       // delete an item
const total = cart.reduce((sum, item) => sum + item.price, 0);    // compute a total
```

By the end of today you'll be able to read and write all three lines comfortably.

## How to run today's examples

Same as Days 3 and 4: plain JavaScript files you run with Node, plus an `App.js` for your playground app.

```bash
cd lessons/day-005-array-methods-map-filter-reduce
node 01-map.js
node 02-filter.js
node 03-reduce.js
```

Paste [`App.js`](App.js) into your playground app and run `npx expo start`.

## Key concepts

All three methods share the same important properties:

- They take a **callback function** (usually an arrow function from Day 3) and call it for each item.
- They **never change the original array**. They return something new.
- That makes them perfect for React state, which must be updated immutably (Day 4).

### 1. `map`: transform every item

`map` returns a **new array of the same length**, where each item is whatever your callback returned.

```js
const prices = [10, 25, 40];
const doubled = prices.map((price) => price * 2); // [20, 50, 80]
```

The callback receives `(item, index, array)`; most of the time you only need `item`, sometimes `index`.

Two patterns you'll use constantly:

```js
// Data -> UI elements (rendering a list)
tasks.map((task) => <Text key={task.id}>{task.title}</Text>)

// Update ONE item immutably (copy the match, keep the rest)
tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
```

### 2. `filter`: keep some items

`filter` returns a **new array with only the items where your callback returned something truthy**. Same length or shorter.

```js
const remaining = tasks.filter((task) => !task.done);
const withoutOne = tasks.filter((task) => task.id !== idToDelete); // immutable delete
```

Its close cousins answer slightly different questions:

| Method | Returns | Question it answers |
|---|---|---|
| `filter` | new array | "Which items match?" |
| `find` | one item or `undefined` | "What's the first item that matches?" |
| `findIndex` | number or `-1` | "Where is it?" |
| `some` | `true`/`false` | "Does at least one match?" |
| `every` | `true`/`false` | "Do all of them match?" |

### 3. `reduce`: boil it down to one value

`reduce` walks the array carrying an **accumulator**. Whatever your callback returns becomes the accumulator for the next item; after the last item, the accumulator is the result.

```js
const total = [12, 30, 8].reduce((sum, n) => sum + n, 0);
//              accumulator ^    ^ item      starting value ^
// 0 -> 12 -> 42 -> 50
```

The result can be anything: a number (totals, counts), an object (grouping, lookup tables by id) or even an array. **Always pass a starting value**; without one, `reduce` on an empty array throws an error.

### Chaining

Because `map` and `filter` return arrays, you can call the next method directly on the result. Read it top to bottom like a recipe:

```js
const cartTotal = items
  .filter((item) => item.inCart)          // 1. keep what's in the cart
  .map((item) => item.price * item.qty)   // 2. line totals
  .reduce((sum, line) => sum + line, 0);  // 3. add them up
```

### Which one do I need?

| You want... | Use |
|---|---|
| Same number of items, each changed | `map` |
| Fewer items | `filter` |
| One single value (number, object...) | `reduce` |
| One item | `find` |
| A yes/no answer | `some` / `every` |

## Code walkthrough

- [`01-map.js`](01-map.js): `map` vs an equivalent `for` loop, using the index, picking fields with parameter destructuring, returning objects (remember the parentheses `({ ... })` from Day 3), toggling one task immutably, the "forgot to `return`" bug, and a text preview of how `map` produces JSX.
- [`02-filter.js`](02-filter.js): filtering by one or more conditions, immutable delete, a case-insensitive search filter, `filter(Boolean)` to drop empty values, then `find`, `findIndex`, `some` and `every`, and finally a `filter` → `map` chain.
- [`03-reduce.js`](03-reduce.js): summing with a printed step-by-step trace, cart totals, finding the most expensive item, counting and grouping into objects, building a lookup table by id, the "no starting value" crash, and a `filter` → `map` → `reduce` chain.
- [`App.js`](App.js): a small shopping list app:
  - `Object.keys(FILTERS).map(...)` renders one button per filter. Each filter is just a function we pass straight to `.filter()`.
  - `items.filter(FILTERS[filterName])` **derives** the visible list from state on every render, so we don't store a second copy of the list.
  - `visibleItems.map((item) => <View key={item.id}>...)` renders the rows. The `key` tells React which row is which.
  - `toggleItem` uses **`map` + spread** to flip one item's `inCart`; `removeItem` uses **`filter`** to delete one.
  - `cartTotal` chains `filter` and `reduce`; `cartCount` uses `reduce` alone.

> Two small operators appear in the code: `a ?? b` (use `b` only when `a` is `null` or `undefined`) and `obj?.prop` (read `prop`, or give `undefined` instead of crashing if `obj` is missing). They're handy with `find`, which can return `undefined`.

> Rendering lists with `.map()` is perfect for a handful of items. For long, scrollable lists you'll use `FlatList` (Day 45), which still relies on the same `key` idea.

## Common mistakes and tips

- **Forgetting `return` with curly braces.** `arr.map((x) => { x * 2 })` gives `[undefined, ...]`. Either drop the braces (`(x) => x * 2`) or write `return`.
- **Returning an object without parentheses.** `arr.map((x) => { id: x })` is a function body, not an object. Write `(x) => ({ id: x })`.
- **Missing `key` when rendering lists.** React warns *"Each child in a list should have a unique key prop"*. Use a stable id from your data, not the array index, if items can be reordered or deleted.
- **Using `map` just to loop.** If you don't use the returned array, use `forEach` (or a `for...of` loop) instead. `map` is for *building* a new array.
- **Forgetting the starting value of `reduce`.** `[].reduce((a, b) => a + b)` throws. Always write `, 0)` or `, {})` or `, [])`.
- **`filter` vs `find`.** `filter` always returns an array (maybe empty `[]`), `find` returns the item itself or `undefined`. `if (tasks.filter(...))` is always true, because even `[]` is truthy!
- **Watch out for mutating methods.** `sort` and `reverse` change the original array; copy first with spread: `[...items].sort(...)`. (Newer JS also has `toSorted()` and `toReversed()`, which return copies.)
- **Don't force `reduce`.** If `map`, `filter`, `some` or `find` expresses your intent, use it; it's easier to read.

## Exercises

1. **Grades report:** given
   ```js
   const students = [
     { name: 'Ada', score: 92 },
     { name: 'Grace', score: 78 },
     { name: 'Linus', score: 55 },
     { name: 'Margaret', score: 88 },
   ];
   ```
   use `filter` and `map` to get the names of everyone who scored 80 or more, use `reduce` to compute the class average, and use `some` to check whether anyone failed (score below 60). Log all three with template literals.
2. **Group and count:** given `const words = ['apple', 'avocado', 'banana', 'blueberry', 'cherry', 'apricot']`, use `reduce` to build an object that groups words by their first letter: `{ a: ['apple', 'avocado', 'apricot'], b: [...], c: [...] }`. Then, with `Object.keys(...)` and `map`, print lines like `a: 3 words`.
3. **Extend the app:** in `App.js`, add a quantity to each item (`qty: 1`) and a "+1" button per row that increases `qty` using `map` + spread. Update `cartTotal` so it uses `price * qty`, show the quantity in each row, and add a "Clear cart" button that removes every item that's in the cart using `filter`.

**Tomorrow (Day 6):** Modern JS: modules, import and export.
