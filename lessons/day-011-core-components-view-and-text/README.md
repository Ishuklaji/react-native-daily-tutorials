# Day 11: Core components: View and Text

For ten days you've been writing `<View>` and `<Text>` in every example without really stopping to look at them. Today you do. These two components are the bricks of every React Native screen: almost everything else (buttons, cards, list rows, headers) is built out of Views and Texts with some style on top.

Yesterday (Day 10) you mapped arrays into rows. Each of those rows was a `View` holding some `Text`. Today you'll learn exactly what each one does, the rules that come with them, and the props you'll reach for most often.

## How to run today's examples

An Expo app only today. Copy [`App.js`](App.js) **and the [`src/`](src) folder** into your playground app, then run `npx expo start`. See [`SETUP.md`](SETUP.md).

## Key concepts

### 1. View is a box

A `View` is an invisible rectangle. It doesn't show anything by itself; you give it a size, a background, padding or a border, and you put other components inside it.

```js
<View style={{ backgroundColor: '#e0e7ff', padding: 12 }}>
  <View style={{ width: 48, height: 48, backgroundColor: 'tomato' }} />
</View>
```

If you know HTML, a View is a `<div>`. But it isn't a web element: on the phone it becomes a real **native view** (a `UIView` on iOS, an Android `ViewGroup`). That's the "native" in React Native.

Things to know about Views:

- **Views nest.** A screen is a tree of Views inside Views.
- **Children stack in a column by default** (top to bottom). `flexDirection: 'row'` lays them out side by side. Flexbox gets three lessons from Day 16.
- **An empty View is useful.** A self-closing `<View style={{ height: 1, backgroundColor: '#ddd' }} />` is a divider; one with just a height is a spacer.
- **Views can't hold raw text.** Words always go inside `Text` (concept 5).

### 2. onLayout: how big did I end up?

You usually don't set exact sizes; the layout works them out. When you need to know the result, `onLayout` tells you:

```js
<View
  onLayout={(event) => {
    const { width, height } = event.nativeEvent.layout;
    setSize({ width, height });
  }}
/>
```

It runs after the View is laid out and again whenever its size or position changes (rotate the phone in the demo). Sizes are in **points**, not pixels; Day 15 explains units.

### 3. Text shows words, and nests inline

Every piece of text on screen lives in a `Text`. Unlike Views, Texts can **nest inside each other**, and the nested parts flow **inline**, like words in a sentence:

```js
<Text>
  Text can be <Text style={{ fontWeight: 'bold' }}>bold</Text> or{' '}
  <Text style={{ fontStyle: 'italic' }}>italic</Text> in one paragraph.
</Text>
```

This is how you style part of a sentence. If you used Views instead, each piece would become its own box on its own line.

### 4. Text styles inherit, but only from Text

A nested `Text` inherits text styles (`color`, `fontSize`, `fontWeight`, `lineHeight`...) from the `Text` around it:

```js
<Text style={{ color: 'red', fontSize: 18 }}>
  Red and 18.
  <Text style={{ fontWeight: 'bold' }}> Bold, and still red and 18.</Text>
</Text>
```

**Views don't pass text styles down.** There's no CSS-style cascade:

```js
<View style={{ backgroundColor: '#1f2937' }}>
  <Text>Still black, on a dark background. 😬</Text>
  <Text style={{ color: 'white' }}>Readable ✅</Text>
</View>
```

Setting `color` on a View does nothing for the Text inside it. Give each Text its own color, or (from Day 22) make a small component that does it for you.

### 5. The Text rules

React Native has no "loose" text like a web page. These four rules prevent most beginner crashes:

1. **Strings and numbers go inside `<Text>`.** `<View>Hello</View>` and `<View>{42}</View>` crash with *"Text strings must be rendered within a &lt;Text&gt; component."*
2. **Beware `0 &&`.** On Day 9 you saw `{count && <Text>...</Text>}` show a stray `0` on the web. In React Native that `0` lands inside a View, so the app **crashes**. Always write `{count > 0 && ...}`.
3. **Spaces at line breaks vanish.** JSX trims whitespace at the start and end of each line, so `Hello,` on one line and `<Text>world</Text>` on the next shows `Hello,world`. Add `{' '}` where you need a space.
4. **Put Views around Text, not inside it.** A View inside a Text works only in limited ways. Use a View as the parent, and nest Text in Text for inline styles.

Also: a line break in your source code isn't a line break on screen. Use `{'\n'}` inside a Text when you want a new line.

### 6. Useful Text props

| Prop | What it does |
|---|---|
| `numberOfLines={3}` | Cut the text after 3 lines and add "…". `0` means no limit. |
| `ellipsizeMode` | Where the "…" goes: `'tail'` (default), `'head'`, `'middle'`, `'clip'` (iOS only). On Android, `head` and `middle` need `numberOfLines={1}`. |
| `adjustsFontSizeToFit` | With `numberOfLines`, shrinks the font instead of cutting. |
| `onPress` / `onLongPress` | Text can be tapped, which is perfect for inline links. |
| `selectable` | Lets the user long-press to select and copy. |
| `accessibilityRole` | `'header'`, `'link'`... tells screen readers what the text is. |
| `allowFontScaling` | Defaults to `true`: text grows when the user picks a larger font in phone settings. Keep it on, and test your layout with big fonts. |

For truncation to work, the Text needs a limited width, for example `flex: 1` inside a row (see the file name example in [`TruncateDemo.js`](src/components/TruncateDemo.js)).

### 7. Styles: a quick preview

Every example uses the `style` prop with objects made by `StyleSheet.create`. A **style array** like `style={[styles.box, styles.red]}` merges styles, and later ones win. You'll learn StyleSheet properly on Day 14; today just notice that some styles belong to Views (`padding`, `backgroundColor`, `borderRadius`) and some only work on Text (`color`, `fontSize`, `fontWeight`, `textAlign`, `lineHeight`).

## Code walkthrough

```
App.js                             header + a ScrollView of four demo cards
src/components/cardStyles.js       shared card styles (a module, Day 6)
src/components/BoxesDemo.js        nested Views, column vs row, divider, onLayout
src/components/NestedTextDemo.js   inline styling, inheritance, dark View trap, \n, links, selectable
src/components/TruncateDemo.js     numberOfLines + Read more, ellipsizeMode, adjustsFontSizeToFit
src/components/TextRulesDemo.js    the four Text rules, with the broken versions in comments
```

- **`App.js`**: the outer View fills the screen. The title uses `accessibilityRole="header"`, which only changes what screen readers announce.
- **`BoxesDemo.js`**: three nested Views with different backgrounds so you can see each box's edges. The same three colored boxes are shown in a column and then in a row. `handleLayout` reads `event.nativeEvent.layout` and stores the rounded size in state, so the text updates when you rotate.
- **`NestedTextDemo.js`**: one paragraph with bold, italic and highlighted words; a red parent whose bold child stays red; black text lost on a dark View next to the fix; a poem using `{'\n'}`; a link built from `onPress` and `Linking.openURL`; and a `selectable` code you can copy.
- **`TruncateDemo.js`**: `numberOfLines={expanded ? 0 : 3}` gives a Read more / Show less toggle. Three buttons, made with `map` and keys from Day 10, switch `ellipsizeMode` on a long file name. Two copies of a headline show shrinking vs cutting.
- **`TextRulesDemo.js`**: tap **+1 message** and **Read all** to see `unread > 0 &&` handle zero safely. The ❌ lines in comments are there to try out: uncomment one, read the error, undo.

## Common mistakes and tips

- **"Text strings must be rendered within a &lt;Text&gt; component."** Look for a string, number, stray `0`, or even a stray character like a `;` or `.` sitting directly inside a View. It often comes from a `0 &&` or a typo after a closing tag.
- **Text color doesn't change.** You put `color` on a View. Move it to the Text.
- **Words run together** (`Hello,world`). JSX trimmed a space at a line break. Add `{' '}`.
- **`numberOfLines` doesn't cut anything.** The Text has no width limit (for example, inside a row without `flex: 1`), so it never "runs out" of space.
- **`ellipsizeMode="middle"` ignored on Android.** It only works with `numberOfLines={1}` there.
- **Making everything a Text.** A Text can't hold layout well. Rows, cards and backgrounds are Views; Text is only for words.
- **Tip:** while learning, give Views a temporary bright `backgroundColor` (or `borderWidth: 1`) to see exactly where each box is. Remove it when the layout looks right.
- **Tip:** in Expo Go, shake the device (or press `m` in the terminal) and open the **Element Inspector** to tap any element and see its View/Text tree and styles.

## Exercises

1. **Article preview card:** create `src/components/ArticleCard.js`. Show a title limited to 2 lines, a byline like "by **Ada Lovelace** · 5 min read" using nested Text, a divider View, and a body paragraph with a Read more / Show less toggle. Use a long title and body so the truncation is visible.
2. **Break it on purpose:** in `TextRulesDemo.js`, (a) put the word `Oops` directly inside the `example` View, (b) change `unread > 0 &&` to `unread &&` and tap **Read all**, (c) add a stray `.` after a closing `</Text>`. Read each error, note which line Expo points to, and fix it.
3. **Receipt:** build a `Receipt` component from Views and Texts only: a centered shop name (`textAlign: 'center'`), three item rows with the name on the left and price on the right (`flexDirection: 'row'` and `justifyContent: 'space-between'`, a sneak peek of Day 17), a dashed divider, a bold total, and a `selectable` order number. Use `onLayout` to show "Receipt height: N points" at the bottom.

**Tomorrow (Day 12):** Image component: local and remote images.
