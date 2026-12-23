# Day 13: ImageBackground and resizeMode

On Day 12 you showed pictures with `Image`. Today you learn how to put content **on top of** a picture with **`ImageBackground`**, and how `resizeMode` decides how a picture fits its box.

## How to run today's examples

Copy [`App.js`](App.js) and the [`src/`](src) folder into your Expo playground app and run `npx expo start`. See [`SETUP.md`](SETUP.md).

## Key concepts

### 1. `Image` cannot have children

`<Image>` is a leaf: anything you put inside it is ignored. To place text or buttons over a picture, use `ImageBackground`.

### 2. `ImageBackground`

It takes the same `source` as `Image` (a `require` or `{ uri }`) but renders its **children on top**:

```js
<ImageBackground source={{ uri: '...' }} style={{ width: '100%', height: 160 }}>
  <Text>Hello</Text>
</ImageBackground>
```

- `style` styles the **container** (size, layout of the children).
- `imageStyle` styles the **picture** (e.g. `borderRadius`).

### 3. `resizeMode`

When the picture's shape differs from its box, `resizeMode` decides what happens:

| Mode | Behavior |
|---|---|
| `cover` | Fills the box, keeps the shape, crops the overflow (default). |
| `contain` | Shows the whole picture, keeps the shape, may leave gaps. |
| `stretch` | Fills the box and distorts the picture. |
| `center` | Centers without scaling up (scales down if too big). |
| `repeat` | Tiles the picture (iOS and Android). |

`cover` is the best for banners and avatars; `contain` for logos and product shots.

### 4. Keep text readable

Text on photos is hard to read. Add a semi-transparent overlay `View` with `backgroundColor: 'rgba(0,0,0,0.4)'`.

## Code walkthrough

```
App.js                            header + ScrollView
src/components/cardStyles.js      shared card styles (from Day 12)
src/components/HeroBanner.js      ImageBackground + overlay text
src/components/ResizeModeDemo.js  buttons (map + key) that change resizeMode via useState
```

- **`HeroBanner`** sets size on `style`, rounds corners with `imageStyle`, and uses `justifyContent: 'flex-end'` to push the overlay to the bottom.
- **`ResizeModeDemo`** stores the current mode in state; tapping a button calls `setMode`, which re-renders the image with the new mode. A gray box makes the gaps visible.

## Common mistakes and tips

- **Children inside `Image`:** they vanish. Use `ImageBackground`.
- **No size:** a remote `ImageBackground` without `width`/`height` in `style` is invisible.
- **`borderRadius` in `style` doesn't round the picture:** use `imageStyle`.
- **Unreadable text:** add an overlay.
- **Wrong default assumption:** the default is `cover`, so a "missing" part of a photo is usually cropped, not lost.

## Exercises

1. **Local background:** use `require('./assets/icon.png')` as the source of an `ImageBackground` with centered text.
2. **Fifth mode:** add `'repeat'` to `MODES` and look at the result with a small local image.
3. **Profile header:** build a 200 px tall header with a photo background, a circular avatar `Image` on top, and the user's name below it.

**Tomorrow (Day 14):** StyleSheet basics
