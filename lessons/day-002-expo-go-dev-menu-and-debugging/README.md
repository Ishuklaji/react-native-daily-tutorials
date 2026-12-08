# Day 2: Tour of Expo Go, dev menu, Fast Refresh and basic debugging

Yesterday you created your first app and saw it change the moment you saved a file. Today we look at the tools that make that possible, and at what to do when things go wrong. Knowing your tools early will save you hours over the next 363 days.

## The pieces you are working with

When you run `npx expo start`, three things work together:

| Piece | What it does |
|---|---|
| **Metro bundler** (in your terminal) | Bundles your JavaScript and serves it to the app. Shows logs and the QR code. |
| **Expo Go** (on your phone) | A ready-made native app that downloads your JavaScript from Metro and runs it. |
| **Your code** (`App.js`) | The only part you write. |

Your phone and computer must be on the **same Wi-Fi network**. If they can't see each other (office/school Wi-Fi, VPN), start with a tunnel:

```bash
npx expo start --tunnel
```

## Terminal shortcuts

With `npx expo start` running, press these keys in the terminal:

| Key | Action |
|---|---|
| `a` | Open on Android emulator / connected device |
| `i` | Open on iOS simulator (macOS only) |
| `w` | Open in the web browser |
| `r` | Reload the app |
| `m` | Toggle the dev menu on the device |
| `j` | Open **React Native DevTools** (debugger) |
| `shift + m` | More tools |
| `?` | Show all commands |

## The dev menu

The dev menu is a hidden panel inside your running app. Open it by:

- **Physical device:** shake the phone (or press `m` in the terminal).
- **Android emulator:** `Ctrl + M` (Windows/Linux) or `Cmd + M` (macOS).
- **iOS simulator:** `Cmd + D` (or `Ctrl + Cmd + Z`).

Useful items:

- **Reload**: restarts your JavaScript from scratch (state is lost).
- **Go home**: back to the Expo Go project list.
- **Open DevTools / JS debugger**: same as pressing `j`.
- **Toggle element inspector**: tap any element to see its styles and size. Great for layout bugs (Days 14–20).
- **Toggle performance monitor**: shows frame rates (we'll care about this in Phase 10).
- **Fast Refresh**: on/off switch. Keep it on.

## Fast Refresh

Fast Refresh re-runs only the code you changed and **keeps component state** when it can.

Try it with [`App.js`](App.js):

1. Tap button 1 a few times so `Count` is above 0.
2. Change the `GREETING` text and save.
3. The title updates, and the count stays the same. 🎉

Fast Refresh does a full remount (state reset) when:

- The file you edited exports things that **aren't** React components as well (e.g. constants used elsewhere).
- You add `// @refresh reset` anywhere in a file, forcing a reset on every edit there.
- You change hook order inside a component.

If the app ever looks "stuck" or out of date, press `r` to reload. That fixes it most of the time.

## Reading logs

- `console.log(...)` → prints in the **terminal** running Metro (and in DevTools if open).
- `console.warn(...)` → terminal + a **yellow** LogBox notification in the app.
- `console.error(...)` → terminal + a **red** LogBox notification. App keeps running.
- **Uncaught errors** → a full-screen **red error overlay** with the message and a stack trace pointing to your file and line number.

LogBox only appears in development. Users of your published app never see it.

### Reading a red screen

Don't panic: read it from the top.

1. **The message** (e.g. `TypeError: Cannot read property 'getName' of undefined`) tells you *what* went wrong.
2. **The first stack frame inside your code** (e.g. `App.js (38:12)`) tells you *where*. Ignore frames from `node_modules`.
3. Fix the code and save. Fast Refresh usually clears the error automatically.

## React Native DevTools

Press `j` in the terminal to open **React Native DevTools** in a Chrome/Edge window. You get:

- **Console**: all logs, and you can type JavaScript expressions.
- **Sources**: set breakpoints by clicking line numbers, step through code.
- **Components** (React DevTools): inspect the component tree, props and state.

A `debugger;` statement in your code pauses execution right there, **but only when DevTools is open**.

## Code walkthrough

[`App.js`](App.js) is a debugging playground with five buttons:

1. **console.log**: increments state and logs it. Watch the terminal.
2. **console.warn**: produces a yellow LogBox toast. Tap it to expand.
3. **console.error (caught)**: we deliberately call a method on `undefined` inside `try/catch`, then log the error. Red toast, app still runs.
4. **Uncaught error**: `throw new Error(...)` with no `catch`, so you see the red screen. Dismiss it to continue.
5. **debugger**: open DevTools with `j`, press the button, and execution pauses so you can inspect `snapshot`.

We also use `Platform.OS` (`'ios'`, `'android'` or `'web'`), which is handy in log messages when you test on several devices.

## Common mistakes and tips

- **"Could not connect to development server"**: phone and PC on different networks, or a firewall. Try `--tunnel`.
- **Looking for logs in the wrong place**: `console.log` output appears in the **terminal**, not on the phone screen.
- **Ignoring yellow warnings**: they often point to real bugs (missing keys in lists, deprecated APIs). Read them.
- **Leaving `debugger;` in code**: harmless without DevTools, but remove it before committing.
- **Stale bundle / weird cache issues**: stop Metro and run `npx expo start --clear`.
- **Expo Go SDK mismatch**: Expo Go supports one SDK version at a time. If it complains, update Expo Go from the store or upgrade the project's SDK.

## Exercises

1. Open the element inspector from the dev menu and tap the title. Find its `fontSize` and change it in code, then confirm Fast Refresh updates it while keeping the count.
2. Add a sixth button that logs an **object** (e.g. `{ name: 'Ada', skills: ['js', 'rn'] }`) and compare how it looks in the terminal vs React Native DevTools.
3. Introduce a typo on purpose (e.g. `<Tex>` instead of `<Text>`), save, read the red screen, find the file and line it points to, then fix it.

**Tomorrow (Day 3):** Modern JS: let/const, arrow functions, template literals.
