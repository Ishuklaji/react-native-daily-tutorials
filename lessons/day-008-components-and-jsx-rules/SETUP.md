# Day 8 setup

No new packages are needed today. `View`, `Text`, `Image`, `ScrollView` and `StyleSheet` all come with React Native, and `expo-status-bar` is already in every new Expo app.

## Node example

Requires Node 18 or newer. No `package.json` is needed: the file uses no `import`s.

```bash
cd lessons/day-008-components-and-jsx-rules
node 01-jsx-is-just-javascript.js
```

## Expo app

1. Use your playground app from Day 1 (or create one with `npx create-expo-app@latest playground`).
2. Copy these into the root of the app, keeping the folder structure:
   ```
   App.js
   src/components/AppHeader.js
   src/components/Avatar.js
   src/components/AboutMe.js
   src/components/JsxRules.js
   src/components/Footer.js
   ```
   If your project uses Expo Router (an `app/` folder), paste the contents of `App.js` into `app/index.js` instead and change the import paths from `./src/components/...` to `../src/components/...`.
3. Run `npx expo start` and open the app in Expo Go.
4. The small logo in the "JSX rules" card loads from the internet. Without a connection it simply stays blank; everything else works offline.
