# Day 1: What is React Native? Setup and your first app

## What is React Native?

React Native lets you build **real native mobile apps** for Android and iOS using JavaScript (or TypeScript) and React.
Unlike a website inside an app, your `<View>` and `<Text>` components turn into real native UI views.

**Key ideas**
- **One codebase, two platforms**: Android and iOS (and web, with Expo).
- **React concepts**: components, props, state, hooks: same as React on the web.
- **No HTML/CSS**: you use components like `View`, `Text`, `Image` and style them with JavaScript objects.

## Expo vs bare React Native

| | Expo (recommended) | Bare React Native CLI |
|---|---|---|
| Setup | Minutes | Needs Android Studio / Xcode |
| Run on phone | Scan a QR code with Expo Go | Build and install manually |
| Native code | Available via Expo Modules / prebuild | Full control from day one |

The official React Native docs recommend starting with a framework like Expo, so we'll use it.

## Setup

1. Install **Node.js LTS**: https://nodejs.org
2. Install **Expo Go** on your phone (Play Store / App Store).
3. Create a project:
   ```bash
   npx create-expo-app@latest my-first-app --template blank
   cd my-first-app
   npx expo start
   ```
4. Scan the QR code with Expo Go (Android) or the Camera app (iOS).
   Press `a` for an Android emulator, `i` for the iOS simulator (macOS), or `w` for web.

## Project structure (blank template)

```
my-first-app/
├── App.js          ← your app starts here
├── app.json        ← app name, icon, splash screen config
├── assets/         ← images, fonts
├── package.json    ← dependencies and scripts
└── node_modules/
```

## Your first app

See [`App.js`](App.js) in this folder. Replace your project's `App.js` with it and save: the app reloads instantly (Fast Refresh).

What's happening:
- `View` is like a `<div>`: a container.
- `Text` is the **only** place you can put text. Raw text outside `<Text>` throws an error.
- `StyleSheet.create` defines styles. Property names are camelCase (`backgroundColor`, not `background-color`).
- `useState` holds the counter; pressing the button updates state and re-renders.

## Exercises

1. Change the greeting to your name.
2. Add a "Reset" button that sets the count back to 0.
3. Change the background color when the count is above 5.

**Tomorrow (Day 2):** Tour of Expo Go, dev menu, Fast Refresh and basic debugging.
