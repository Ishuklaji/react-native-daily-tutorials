# Day 11 setup

No new packages are needed today. `View`, `Text`, `Button`, `ScrollView`, `Linking` and `StyleSheet` come with React Native, `useState` comes with React, and `expo-status-bar` is already in every new Expo app.

There's no Node example today: View and Text only exist inside a React Native app, so everything runs in Expo.

## Expo app

1. Use your playground app from Day 1 (or create one with `npx create-expo-app@latest playground`).
2. Copy these into the root of the app, keeping the folder structure (you can delete yesterday's `src/` files; nothing here depends on them):
   ```
   App.js
   src/components/cardStyles.js
   src/components/BoxesDemo.js
   src/components/NestedTextDemo.js
   src/components/TruncateDemo.js
   src/components/TextRulesDemo.js
   ```
   If your project uses Expo Router (an `app/` folder), paste the contents of `App.js` into `app/index.js` instead and change the import paths from `./src/...` to `../src/...`.
3. Run `npx expo start` and open the app in Expo Go.
4. Try each card: rotate the phone (onLayout card), tap **Read more**, switch the ellipsize buttons, long-press the code box, and tap **+1 message** / **Read all**.
5. To see the famous error, uncomment one of the ❌ lines in `TextRulesDemo.js` (for example replace `<Text>{42}</Text>` with `{42}`), save, read the red screen, then undo.
