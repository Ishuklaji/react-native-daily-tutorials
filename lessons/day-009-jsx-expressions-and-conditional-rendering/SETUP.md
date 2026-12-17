# Day 9 setup

No new packages are needed today. `View`, `Text`, `Button`, `ScrollView` and `StyleSheet` come with React Native, `useState` comes with React, and `expo-status-bar` is already in every new Expo app.

## Node example

Requires Node 18 or newer. No `package.json` is needed: the file uses no `import`s.

```bash
cd lessons/day-009-jsx-expressions-and-conditional-rendering
node 01-expressions-and-conditions.js
```

## Expo app

1. Use your playground app from Day 1 (or create one with `npx create-expo-app@latest playground`).
2. Copy these into the root of the app, keeping the folder structure (you can replace yesterday's `src/components` files; nothing here depends on them):
   ```
   App.js
   src/components/ExpressionsCard.js
   src/components/WeatherCard.js
   src/components/SaleBanner.js
   ```
   If your project uses Expo Router (an `app/` folder), paste the contents of `App.js` into `app/index.js` instead and change the import paths from `./src/components/...` to `../src/components/...`.
3. Run `npx expo start` and open the app in Expo Go.
4. The yellow sale banner only appears on Fridays and Saturdays. To see it any day, edit `SALE_DAYS` in `SaleBanner.js` (see the comment there).
