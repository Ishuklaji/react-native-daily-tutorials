# Day 12: Image component: local and remote images

Yesterday (Day 11) you learned that `View` and `Text` are the bricks of a screen. Today you add pictures with the **`Image`** component. Avatars, product photos and banners all use it.

## How to run today's examples

Copy [`App.js`](App.js) and the [`src/`](src) folder into your Expo playground app and run `npx expo start`. See [`SETUP.md`](SETUP.md).

## Key concepts

### 1. Local images use `require`

A local image is a file inside your project, bundled with the app:

```js
<Image source={require('./assets/icon.png')} />
```

The path must be a **fixed string**. `require(name)` with a variable does not work, because the bundler must find the file before the app runs. Because the file is bundled, React Native knows its size and can show it without any `style`.

Tip: put `icon@2x.png` and `icon@3x.png` next to `icon.png` and React Native picks the sharpest one for the screen.

### 2. Remote images use `{ uri }`

A remote image lives on a server. Pass an **object**, not a string:

```js
<Image source={{ uri: 'https://picsum.photos/200' }} style={{ width: 200, height: 200 }} />
```

Common mistakes: `source="https://..."` (a string) does nothing, and `source={require('https://...')}` crashes.

### 3. Remote images need a size

React Native can't know a remote image's size before it downloads. If you don't set `width` and `height`, the image is **0 × 0 and invisible**. This is the #1 beginner "my image doesn't show" bug.

### 4. Keeping the shape: `aspectRatio`

If you know the width but want the height to follow the picture's shape, use `aspectRatio` (width ÷ height):

```js
<Image source={photo} style={{ width: 300, aspectRatio: 2 }} />  // 300 × 150
```

### 5. Useful props

| Prop | What it does |
|---|---|
| `resizeMode` | `'cover'` (fill and crop), `'contain'` (fit all, may leave gaps), `'stretch'` (distort), `'center'`. More on Day 13. |
| `onLoadEnd` | Runs when loading finishes, success or not. Good for hiding a spinner. |
| `onError` | Runs when the download fails. Show a fallback. |
| `accessibilityLabel` | What screen readers say. Describe the picture. |
| `borderRadius` (style) | Rounded corners; half the size makes a circle. |

### 6. Loading and error states

Photos take time. Good apps show a spinner (`ActivityIndicator`) while loading and a message or placeholder if it fails. `RemoteImageDemo.js` does both with two `useState` values (Day 8 and later).

## Code walkthrough

```
App.js                              header + ScrollView of three cards
src/components/cardStyles.js        shared card styles
src/components/LocalImageDemo.js    require() with the bundled icon
src/components/RemoteImageDemo.js   { uri }, spinner via onLoadEnd, onError fallback
src/components/SizingDemo.js        resizeMode buttons and aspectRatio
```

- **`LocalImageDemo`** loads `assets/icon.png` and rounds its corners.
- **`RemoteImageDemo`** wraps the image in a fixed-size View so the spinner can sit on top with `position: 'absolute'`. A second image with a broken URL triggers `onError`, which swaps it for a message.
- **`SizingDemo`** puts a 2:1 photo into a 200 × 200 box. Tap the buttons (built with `map` and keys, Day 10) to see how each `resizeMode` behaves.

## Common mistakes and tips

- **Image invisible:** remote image without `width`/`height`.
- **`source` as a string:** use `{{ uri: '...' }}`.
- **`require` with a variable:** use a fixed path, or an object that maps names to `require` calls.
- **Plain `http://` URLs** may be blocked on iOS and Android. Prefer `https://`.
- **Forgetting accessibility:** add `accessibilityLabel` to meaningful images.
- **Huge images:** a 4000 px photo in a 100 px box wastes memory. Ask the server for a smaller one.

## Exercises

1. **Avatar:** build an `Avatar` component with a `size` prop that shows a remote image as a circle (`borderRadius: size / 2`).
2. **Fallback:** extend `RemoteImageDemo` so that when `onError` fires, a local image (`icon.png`) is shown instead of text.
3. **Gallery:** make an array of 4 image objects with `id` and `uri`, and render them in a row with `map` and `key`, each 80 × 80 with rounded corners.

**Tomorrow (Day 13):** ImageBackground and resizeMode
