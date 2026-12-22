# Day 12 setup

No new packages are needed: `Image` and `ActivityIndicator` come with React Native.

1. Use your playground app (or `npx create-expo-app@latest playground`). A new Expo app already contains `assets/icon.png`, which the local example uses.
2. Copy `App.js` and `src/components/` into the root of the app.
3. Run `npx expo start` and open it in Expo Go. Remote images need an internet connection.
4. If your project uses Expo Router, paste `App.js` into `app/index.js` and change imports to `../src/...`.
