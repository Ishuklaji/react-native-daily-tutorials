# Day 6 setup

No new packages are needed today.

## Node examples

Requires Node 18 or newer.

```bash
cd lessons/day-006-modules-import-export
node 01-named-exports.js
node 02-default-exports.js
node 03-barrels-and-module-scope.js
```

The `package.json` in this folder only contains `"type": "module"` so Node treats `.js` files as ES modules. Don't copy it into your Expo app.

## Expo app

1. Use your playground app from Day 1 (or create one with `npx create-expo-app@latest playground`).
2. Copy these into the root of the app, keeping the folder structure:
   ```
   App.js
   src/data/products.js
   src/utils/cart.js
   src/components/ProductRow.js
   src/components/CartSummary.js
   ```
   If your project uses Expo Router (an `app/` folder), paste the contents of `App.js` into `app/index.js` instead and change the import paths from `./src/...` to `../src/...`.
3. Run `npx expo start` and open the app in Expo Go.
