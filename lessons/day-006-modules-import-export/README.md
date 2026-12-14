# Day 6: Modern JS: modules, import and export

Yesterday (Day 5) you used `map`, `filter` and `reduce` to build a shopping list, and the whole app lived in one `App.js`. That works for a demo, but real apps have hundreds of files: screens, components, helpers, data, theme colors. Today you'll learn how JavaScript files share code with each other: **modules**, with **`export`** and **`import`**.

You've been writing imports since Day 1 without thinking about it:

```js
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
export default function App() { ... }
```

By the end of today you'll know exactly what every part of those lines means, and you'll split an app into several files yourself.

## How to run today's examples

Plain JavaScript files you run with Node, plus a small multi-file Expo app.

```bash
cd lessons/day-006-modules-import-export
node 01-named-exports.js
node 02-default-exports.js
node 03-barrels-and-module-scope.js
```

The lesson folder has a tiny [`package.json`](package.json) with `"type": "module"`. That tells Node to treat `.js` files as modules so `import`/`export` work. Expo projects are already set up for this, so you never need it there.

For the app, copy [`App.js`](App.js) **and the whole [`src/`](src) folder** into your playground app, then run `npx expo start`. See [`SETUP.md`](SETUP.md).

## Key concepts

### 1. What is a module?

A **module is just a file**. Everything you declare in it is **private to that file** by default. Two files can both have a `const total` without clashing.

To share something, the file must **`export`** it, and the file that wants it must **`import`** it. That's the whole idea: each file chooses what it shows to the outside world.

```
utils/math.js ──export add──▶ 01-named-exports.js (import { add })
```

### 2. Named exports: many per file, imported with `{ }`

Put `export` in front of any `const`, `function` or `class`:

```js
// utils/math.js
export const TAX_RATE = 0.2;
export function add(a, b) { return a + b; }
export const multiply = (a, b) => a * b;
const roundTo2 = (n) => Math.round(n * 100) / 100; // not exported: private
```

Import them with **curly braces**, using the **exact same names**:

```js
import { add, TAX_RATE } from './utils/math.js';
```

It looks like object destructuring from Day 4, and it behaves similarly: you only pick what you need. Two useful variations:

```js
import { subtract as minus } from './utils/math.js'; // rename with `as`
import * as MathUtils from './utils/math.js';        // everything, as one object
MathUtils.add(1, 2);
```

You can also export a list at the bottom of a file: `export { subtract, average };`.

### 3. Default exports: one per file, imported without `{ }`

A file can have **one** default export: its "main thing".

```js
// utils/formatPrice.js
export default function formatPrice(amount, currency = '$') {
  return `${currency}${amount.toFixed(2)}`;
}
```

Import it **without braces**, and **you choose the name**:

```js
import formatPrice from './utils/formatPrice.js';
import showMoney from './utils/formatPrice.js'; // same function, different name
```

A file can have a default export *and* named exports. Import both in one line, default first:

```js
import formatPrice, { formatPercent } from './utils/formatPrice.js';
// same shape as: import React, { useState } from 'react';
```

### Named vs default at a glance

| | Named export | Default export |
|---|---|---|
| How many per file | As many as you like | At most one |
| Export | `export const add = ...` | `export default function App() {...}` |
| Import | `import { add } from './math'` | `import App from './App'` |
| Name when importing | Must match (or rename with `as`) | Anything you like |
| Typical use | Helpers, constants, hooks | A screen or component file's main component |

In React Native, a common convention is **one component per file as the default export**, and **helpers as named exports**. That's exactly how today's app is organised. (Some teams prefer named exports everywhere because the names stay consistent; both are fine, just be consistent.)

### 4. Paths: where does the import come from?

| You write | It means |
|---|---|
| `'react'`, `'react-native'`, `'expo-status-bar'` | A **package** from `node_modules` (installed with npm / `npx expo install`) |
| `'./utils/cart'` | A file **relative to the current file**: `./` = same folder |
| `'../utils/cart'` | Go **up one folder** first, then into `utils/` |

In Expo the bundler (Metro) lets you leave off `.js`. Plain Node with ES modules needs the full file name, which is why the Node examples write `./utils/math.js`.

### 5. Modules run once and are shared

The first time any file imports a module, its top-level code runs. After that it's **cached**: every other import gets the **same instance**. [`03-barrels-and-module-scope.js`](03-barrels-and-module-scope.js) imports `counter.js` twice; its `console.log` prints once, and both imports share one `count`.

Also, imports are **hoisted**: all imported modules load *before* the importing file's own code runs, wherever the `import` line is written. Keep imports at the top anyway; that's the convention.

### 6. Barrel files: one import for a whole folder

An `index.js` that re-exports from other files is called a **barrel**:

```js
// utils/index.js
export { add, multiply } from './math.js';
export { default as formatPrice } from './formatPrice.js'; // default -> named
export * from './counter.js';
```

Now callers can write one line: `import { add, formatPrice } from './utils/index.js';` (and in Expo simply `from './utils'`, because Metro looks for `index.js` in a folder).

### 7. The old way: CommonJS

You'll sometimes see `require(...)` and `module.exports = ...`, especially in config files like `babel.config.js` or `metro.config.js`. That's **CommonJS**, Node's older module system. For your app code, always use `import` / `export`.

## Code walkthrough

- [`utils/math.js`](utils/math.js): named exports written inline (`export const ...`) and as a list (`export { subtract, average }`), plus a private helper.
- [`utils/formatPrice.js`](utils/formatPrice.js): a default export alongside a named export.
- [`utils/counter.js`](utils/counter.js): module-level private state that proves modules run once.
- [`utils/index.js`](utils/index.js): a barrel that re-exports from the other three.
- [`01-named-exports.js`](01-named-exports.js): named imports, renaming with `as`, `* as` namespaces, proof that unexported names aren't visible, and that imports are read-only.
- [`02-default-exports.js`](02-default-exports.js): default imports with any name, default + named in one line, and the braces mix-up.
- [`03-barrels-and-module-scope.js`](03-barrels-and-module-scope.js): importing through the barrel, import hoisting, the shared module instance, and a note on CommonJS.
- The Expo app splits yesterday's single-file idea into a small project:
  ```
  App.js                      default export App, imports everything below
  src/
    data/products.js          default export: the product list
    utils/cart.js             named exports: addToCart, removeFromCart, cartSubtotal, ...
    components/ProductRow.js  default export: one product row with − / + buttons
    components/CartSummary.js default export: totals, uses `import * as Cart`
  ```
  - `src/utils/cart.js` contains **pure functions** (no React). They reuse Day 4 (spread, rest) and Day 5 (`reduce`, `find`) to update the cart immutably.
  - `ProductRow.js` imports `formatPrice` with `'../utils/cart'`: up one folder from `components/`, then into `utils/`.
  - `App.js` only wires things together: state plus imports. Notice how short and readable it is compared with Day 5.

> `ProductRow` and `CartSummary` are **components that receive props** (`product`, `onAdd`, ...). You'll study components and props properly on Day 8. For today, just notice how they're exported and imported.

## Common mistakes and tips

- **Braces mix-up.** `import { formatPrice } from './formatPrice'` when the file uses `export default` gives `undefined` (Metro) or a SyntaxError (Node). Default → no braces. Named → braces.
- **Typos in named imports.** `import { addTocart } from './cart'` silently gives `undefined` in Metro, then crashes later with *"addTocart is not a function"*. Names must match exactly, including case.
- **"Element type is invalid... got: undefined".** This famous React Native error almost always means a component was imported the wrong way (braces vs no braces) or not exported at all.
- **Wrong relative path.** *"Unable to resolve module ./utils/cart"* means the path is wrong. Count folders: from `src/components/`, `utils` is at `../utils`.
- **Forgetting to export.** If it's not exported, nobody else can use it. That's a feature: only export what other files need.
- **Two default exports in one file.** Not allowed. Make the extra ones named exports.
- **Circular imports.** If `a.js` imports `b.js` and `b.js` imports `a.js`, one of them may see `undefined`. If you hit odd `undefined` values, look for a cycle and move the shared code into a third file.
- **Tip:** give files the same name as their default export (`ProductRow.js` → `ProductRow`). It makes projects much easier to navigate.

## Exercises

1. **Your own utils module:** create `utils/strings.js` with three named exports: `capitalize(word)`, `truncate(text, max)` (adds `...` when the text is longer than `max`) and `const ELLIPSIS = '...'`. Import them into a new `04-my-strings.js` file, try each one, then rename one with `as` and import the whole module with `* as Str`.
2. **Default vs named:** add a default export to `utils/strings.js` (e.g. a `slugify(text)` function that turns `"Hello World"` into `"hello-world"`). Import it together with `capitalize` in a single import line. Then add both to the barrel `utils/index.js` and import them from there.
3. **Refactor the app:** in the Expo app, move the inline `styles` of `App.js` into `src/theme/colors.js` (named exports like `PRIMARY`, `BACKGROUND`, `CARD`) and use those constants in `App.js`, `ProductRow.js` and `CartSummary.js`. Then create `src/components/index.js` as a barrel so `App.js` can write `import { ProductRow, CartSummary } from './src/components';`.

**Tomorrow (Day 7):** Modern JS: promises and async/await.
