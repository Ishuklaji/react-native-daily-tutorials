# Day 14: StyleSheet basics

On Day 13 you styled `ImageBackground` with style objects. Today you learn the tool behind every style so far: **`StyleSheet`**, and how to combine styles cleanly.

## How to run today's examples

Copy [`App.js`](App.js) and the [`src/`](src) folder into your Expo playground app and run `npx expo start`. See [`SETUP.md`](SETUP.md).

## Key concepts

### 1. Styles are JavaScript objects
There is no CSS file. A style is an object with camelCase keys: `backgroundColor`, `fontSize`, `borderRadius`.

### 2. Inline styles
```js
<View style={{ padding: 12, backgroundColor: 'gold' }} />
```
Quick, but noisy and hard to reuse.

### 3. `StyleSheet.create`
```js
const styles = StyleSheet.create({
  box: { padding: 12, backgroundColor: 'gold' },
});
<View style={styles.box} />
```
It groups styles under names, keeps JSX tidy, and catches unknown style properties early (especially with TypeScript later).

### 4. Combining styles with arrays
`style` accepts an array; **later items win**:
```js
<View style={[styles.button, active && styles.buttonActive, { opacity: 0.8 }]} />
```
`false`, `null` and `undefined` are ignored, so `condition && style` works (Day 9 conditional rendering, applied to styles).

### 5. No cascading
Unlike CSS, a child does **not** inherit a parent's styles (only `Text` inside `Text` inherits). Style each component directly.

## Code walkthrough

```
App.js                              header + ScrollView
src/components/InlineVsSheet.js     same box via inline and StyleSheet
src/components/StyleComposition.js  arrays, conditional styles, overrides
```

- **`InlineVsSheet`** shows both approaches side by side.
- **`StyleComposition`** toggles `styles.buttonActive` with `useState`; the array order decides which `backgroundColor` wins.

## Common mistakes and tips

- **CSS names:** `background-color` is wrong; use `backgroundColor`.
- **Units:** numbers are density-independent pixels; don't write `'12px'`.
- **Order in arrays:** put overrides last.
- **Expecting inheritance:** `color` on a `View` does not reach its `Text`.
- **Defining `StyleSheet.create` inside the component:** put it at module level so it is created once.

## Exercises

1. **Card:** create a `card` style (padding, radius, background) and use it on three `View`s.
2. **Toggle:** make a `Pressable` that switches between two styles on tap using an array.
3. **Override:** build a base `badge` style plus `badgeSuccess` and `badgeError` variants.

**Tomorrow (Day 15):** Colors, units and dimensions
