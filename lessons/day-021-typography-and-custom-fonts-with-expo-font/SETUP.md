# Day 21 setup

Install the font packages with Expo's installer so versions match your SDK:

```bash
npx expo install expo-font @expo-google-fonts/inter
```

1. Use your playground app (or `npx create-expo-app@latest playground`).
2. Copy `App.js` and `src/components/` into the root of the app.
3. Run `npx expo start` and open it in Expo Go.
4. With Expo Router, paste `App.js` into `app/index.js` and change imports to `../src/...`.
