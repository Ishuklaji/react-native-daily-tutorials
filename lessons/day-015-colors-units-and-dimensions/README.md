# Day 15: Colors, units and dimensions

On Day 14 you organized styles with `StyleSheet`. Today you learn the values that go inside them: **colors**, **units**, and how to read the **screen size**.

## How to run today's examples

Copy [`App.js`](App.js) and the [`src/`](src) folder into your Expo playground app and run `npx expo start`. See [`SETUP.md`](SETUP.md).

## Key concepts

### 1. Color formats
React Native accepts several formats:
- Names: `'tomato'`, `'white'`
- Hex: `'#4f46e5'`, short `'#0a8'`, with alpha `'#4f46e580'`
- `rgb(34, 197, 94)` and `rgba(0, 0, 0, 0.4)`
- `hsl(280, 70%, 50%)`

Always pass colors as **strings**. `rgba` and 8-digit hex give transparency.

### 2. Units
Numbers have no unit: `width: 100` means 100 **density-independent pixels (dp)**. The same number looks about the same physical size on any screen. Never write `'100px'`.

### 3. Percentages
Strings like `'50%'` are relative to the **parent's** size: `width: '50%'`.

### 4. Reading the screen size
```js
const { width, height } = useWindowDimensions();
```
This hook re-renders your component when the size changes (for example on rotation). It is preferred over the older `Dimensions.get('window')`, which does not update by itself.

### 5. PixelRatio
`PixelRatio.get()` tells you how many physical pixels make one dp (2 or 3 on most phones). You rarely need it, but it explains why images may need `@2x`/`@3x` versions (Day 12).

## Code walkthrough

```
App.js                                header + ScrollView
src/components/ColorFormats.js        swatches for each color format
src/components/DimensionsDemo.js      fixed, percent and computed widths
```

- **`ColorFormats`** maps over an array (Day 10) and applies each color with an array style (Day 14).
- **`DimensionsDemo`** shows three ways to size a box and prints the window size live.

## Common mistakes and tips

- **Using units:** `'12px'` or `'12dp'` are invalid; use `12`.
- **Unquoted colors:** `backgroundColor: #fff` is a syntax error; use `'#fff'`.
- **Percent without a sized parent:** the result may be 0 or surprising.
- **Using `Dimensions.get` once at module level:** it will not update on rotation.
- **Low contrast:** light gray text on white is hard to read; check contrast.

## Exercises

1. **Palette:** build a row of five swatches using five different color formats.
2. **Responsive box:** make a square whose side is 60% of the window width.
3. **Orientation:** show "Portrait" or "Landscape" text using `width` and `height` from `useWindowDimensions`.

**Tomorrow (Day 16):** Flexbox: flexDirection and flex
