# Day 10 setup

No new packages are needed today. `View`, `Text`, `Button`, `ScrollView`, `Switch`, `TextInput` and `StyleSheet` come with React Native, `useState` and `Fragment` come with React, and `expo-status-bar` is already in every new Expo app.

## Node example

Requires Node 18 or newer. No `package.json` is needed: the file uses no `import`s.

```bash
cd lessons/day-010-rendering-lists-with-map-and-keys
node 01-lists-and-keys.js
```

## Expo app

1. Use your playground app from Day 1 (or create one with `npx create-expo-app@latest playground`).
2. Copy these into the root of the app, keeping the folder structure (you can delete yesterday's `src/components` files; nothing here depends on them):
   ```
   App.js
   src/data/contacts.js
   src/components/GroupedContacts.js
   src/components/KeyBugDemo.js
   ```
   If your project uses Expo Router (an `app/` folder), paste the contents of `App.js` into `app/index.js` instead and change the import paths from `./src/...` to `../src/...`.
3. Run `npx expo start` and open the app in Expo Go.
4. Scroll to **The index-key bug** card at the bottom and follow the steps in the comment at the top of `KeyBugDemo.js`.
