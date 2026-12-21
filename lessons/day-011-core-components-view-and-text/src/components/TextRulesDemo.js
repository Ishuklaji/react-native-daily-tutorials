import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { cardStyles } from './cardStyles';

// THE TEXT RULES (and the error you WILL see at least once).
//
//   "Text strings must be rendered within a <Text> component."
//
// React Native has no "loose" text like a web page does. A string or a number
// sitting directly inside a <View> crashes the screen with that error.
// The broken versions are in comments below so the app keeps running.
// Try uncommenting one to see the red error screen, then put it back.

export default function TextRulesDemo() {
  const [unread, setUnread] = useState(0);

  return (
    <View style={cardStyles.card}>
      <Text style={cardStyles.cardTitle}>The Text rules</Text>

      <Text style={cardStyles.label}>Rule 1: strings and numbers go inside Text</Text>
      {/* ❌ <View>Hello</View>             -> error
          ❌ <View>{42}</View>              -> error (numbers count too)
          ✅ <View><Text>Hello</Text></View> */}
      <View style={styles.example}>
        <Text>Hello from inside a Text ✅</Text>
        {/* Numbers and template literals are fine inside Text. */}
        <Text>{42}</Text>
        <Text>{`2 + 2 = ${2 + 2}`}</Text>
      </View>

      <Text style={cardStyles.label}>Rule 2: watch out for 0 &&</Text>
      {/* Day 9's 0 && bug is WORSE in React Native. On the web it shows a
          stray "0". Here the 0 lands inside a View, so it CRASHES.
          ❌ {unread && <Text>...</Text>}   -> crash when unread is 0
          ✅ {unread > 0 && <Text>...</Text>} */}
      <View style={styles.example}>
        {unread > 0 && <Text style={styles.badge}>📬 You have {unread} unread messages</Text>}
        {unread === 0 && <Text style={cardStyles.muted}>No unread messages.</Text>}
      </View>
      <View style={styles.buttons}>
        <Button title="+1 message" onPress={() => setUnread(unread + 1)} />
        <Button title="Read all" onPress={() => setUnread(0)} />
      </View>

      <Text style={cardStyles.label}>Rule 3: spaces at line breaks disappear</Text>
      {/* JSX trims whitespace at the start and end of each line. The first
          Text renders "Hello,world" with no space! */}
      <View style={styles.example}>
        <Text>
          Hello,
          <Text style={styles.bold}>world</Text>
        </Text>
        <Text>
          Hello,{' '}
          <Text style={styles.bold}>world</Text> ✅
        </Text>
      </View>

      <Text style={cardStyles.label}>Rule 4: Views go around Text, not inside it</Text>
      {/* Put a View inside a Text and layout gets unpredictable (it's an
          "inline view" with limited support). Use a View as the parent and
          nest Text inside Text for inline styling instead. */}
      <View style={styles.tagRow}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>#react-native</Text>
        </View>
        <View style={styles.tag}>
          <Text style={styles.tagText}>#expo</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  example: {
    backgroundColor: '#f9fafb',
    borderLeftWidth: 3,
    borderLeftColor: '#34d399',
    padding: 10,
    gap: 4,
  },
  badge: {
    fontWeight: '600',
    color: '#065f46',
  },
  buttons: {
    flexDirection: 'row',
    gap: 8,
  },
  bold: { fontWeight: 'bold' },
  tagRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tag: {
    backgroundColor: '#eef2ff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  tagText: {
    color: '#3730a3',
  },
});
