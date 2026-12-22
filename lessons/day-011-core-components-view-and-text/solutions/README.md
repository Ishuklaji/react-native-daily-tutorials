# Day 11: Exercise solutions

Try the exercises on your own first, then compare.

| Exercise | File |
|---|---|
| 1. Article preview card | [src/components/ArticleCard.js](src/components/ArticleCard.js) |
| 2. Break it on purpose | Explained below |
| 3. Receipt | [src/components/Receipt.js](src/components/Receipt.js) |

Copy the files into your playground's `src/components/` and render `<ArticleCard />` and `<Receipt />` in `App.js`.

## Exercise 2: the three errors

- **(a) `Oops` directly inside a View:** *"Text strings must be rendered within a &lt;Text&gt; component."* Every piece of text, even one word, must be inside `<Text>`.
- **(b) `unread &&` with 0:** the same error. `0 && ...` returns `0`, and React Native tries to render the number `0` inside a View. Use `unread > 0 &&` so the left side is a real boolean (you met this on Day 9).
- **(c) a stray `.` after `</Text>`:** again the same error, because the `.` is a text node sitting inside a View. These are easy to miss, so Expo's line number is your best friend: look right next to the closing tag it points at.

All three have the same rule behind them: **in React Native, text lives only inside `<Text>`.**
