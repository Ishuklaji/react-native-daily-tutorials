# Day 21: Typography and custom fonts with expo-font

On Day 20 you added borders and shadows. Today you style the most common thing in any app: text.

## How to run today's examples

Follow [`SETUP.md`](SETUP.md) (it installs `expo-font` and a Google font), copy [`App.js`](App.js) and [`src/`](src) into your Expo playground app and run `npx expo start`.

## Key concepts

### 1. Text style props
`fontSize`, `fontWeight`, `fontStyle`, `letterSpacing`, `lineHeight`, `textAlign` and `textDecorationLine` control how text looks. They apply to `<Text>` only, not `<View>`.

### 2. System fonts
Without `fontFamily`, React Native uses the platform font (San Francisco on iOS, Roboto on Android).

### 3. Custom fonts with expo-font
`useFonts` from `expo-font` loads font files (or font packages like `@expo-google-fonts/inter`) and returns `[loaded, error]`. Render your UI only once `loaded` is true.

### 4. One family name per weight
On native, each weight is a separate font name (`Inter_400Regular`, `Inter_700Bold`). Set `fontFamily` to that name instead of relying on `fontWeight`.

### 5. Using your own font files
Put a `.ttf` in `assets/fonts/` and load it: `useFonts({ MyFont: require('./assets/fonts/MyFont.ttf') })`.

## Code walkthrough

```
App.js                              loads fonts, shows a spinner until ready
src/components/TextStyles.js        built-in typography props
src/components/CustomFontDemo.js    Inter Regular/Bold toggled with state
```

- **`App`**: calls `useFonts`; returns an `ActivityIndicator` until `loaded`.
- **`TextStyles`**: a card listing each text prop in action.
- **`CustomFontDemo`**: state `bold` switches `fontFamily` between two loaded fonts.

## Common mistakes and tips

- **Font not applied:** the `fontFamily` string must exactly match the key you passed to `useFonts`.
- **Rendering before load:** using a font before it loads causes errors or a flash; gate on `loaded`.
- **`fontWeight` with custom fonts:** it often does nothing; load a separate weight and use its name.
- **Too many fonts:** each one adds to app size; load only the weights you use.

## Exercises

1. **Heading and body:** load Inter Regular and Bold and build an article with a bold title and a regular paragraph with `lineHeight`.
2. **Your own font:** download a `.ttf`, put it in `assets/fonts/`, load it and apply it to a quote.
3. **Type scale:** create a `typography.js` file exporting styles (`h1`, `h2`, `body`, `caption`) and use them across a screen.

**Tomorrow (Day 22):** Props: passing data to components
