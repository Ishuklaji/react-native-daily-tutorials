# Day 20: Borders, shadows and elevation

On Day 19 you placed views precisely. Today you make them look like real UI: outlines, rounded corners and depth.

## How to run today's examples

Copy [`App.js`](App.js) and the [`src/`](src) folder into your Expo playground app and run `npx expo start`. See [`SETUP.md`](SETUP.md).

## Key concepts

### 1. Borders
`borderWidth` and `borderColor` draw an outline. You can target a side: `borderBottomWidth`, `borderLeftColor`, and so on. Without `borderWidth` nothing is drawn.

### 2. borderRadius
Rounds corners. A radius of half the width/height of a square makes a circle. There are also per-corner versions such as `borderTopLeftRadius`.

### 3. Shadows on iOS
Use `shadowColor`, `shadowOffset`, `shadowOpacity` and `shadowRadius`.

### 4. Elevation on Android
Android ignores the `shadow*` props and uses a single number, `elevation`. Higher means a bigger, softer shadow.

### 5. Cross-platform
Set both sets of props. In newer React Native you can also use `boxShadow` (e.g. `boxShadow: '0 2px 8px rgba(0,0,0,0.2)'`) on the New Architecture.

## Code walkthrough

```
App.js                           header + ScrollView
src/components/BorderDemo.js     plain, rounded, circle and single-side borders
src/components/ShadowDemo.js     card whose shadow/elevation changes on tap
```

- **`BorderDemo`**: four 80x80 boxes showing different border styles.
- **`ShadowDemo`**: state `level` (1-4) drives both `shadowRadius`/`shadowOffset` (iOS) and `elevation` (Android).

## Common mistakes and tips

- **No shadow on iOS:** the view needs a `backgroundColor`; shadows are drawn from the view's shape.
- **No shadow on Android:** you set `shadowColor` only; use `elevation`.
- **Clipped shadow:** a parent with `overflow: 'hidden'` cuts off child shadows.
- **Border adds size?** In React Native borders are inside the box, they don't enlarge it.

## Exercises

1. **Pill button:** make a button with a 2px border and fully rounded ends.
2. **Profile card:** a card with a circular avatar, a bottom-only divider and a soft shadow.
3. **Pressed state:** reduce a card's elevation while it is pressed using `Pressable`'s `pressed` state.

**Tomorrow (Day 21):** Typography and custom fonts with expo-font
