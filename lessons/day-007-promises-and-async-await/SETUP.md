# Day 7 setup

No new packages are needed today. `fetch` is built into React Native (and into Node 18+).

## Node examples

Requires Node 18 or newer. They use a fake API, so no internet is needed.

```bash
cd lessons/day-007-promises-and-async-await
node 01-callbacks-and-promises.js
node 02-async-await.js
node 03-parallel-and-timeouts.js
```

The `package.json` in this folder only contains `"type": "module"` so Node treats `.js` files as ES modules. Don't copy it into your Expo app.

## Expo app

1. Use your playground app from Day 1 (or create one with `npx create-expo-app@latest playground`).
2. Copy these into the root of the app, keeping the folder structure:
   ```
   App.js
   src/api/users.js
   ```
   If your project uses Expo Router (an `app/` folder), paste the contents of `App.js` into `app/index.js` instead and change the import path from `./src/api/users` to `../src/api/users`.
3. Run `npx expo start` and open the app in Expo Go.
4. The phone (or simulator) needs internet access: the app loads data from the public test API `https://jsonplaceholder.typicode.com`. No API key is required.
