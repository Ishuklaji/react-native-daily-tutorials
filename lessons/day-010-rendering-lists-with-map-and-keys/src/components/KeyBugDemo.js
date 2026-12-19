import { useState } from 'react';
import { Button, StyleSheet, Switch, Text, TextInput, View } from 'react-native';

// SEE THE INDEX-KEY BUG WITH YOUR OWN EYES.
// Each row has a TextInput. Whatever you type lives INSIDE that input on
// screen, not in our data array. (Inputs get their own lessons from Day 37.)
// When the list changes, React decides which old input belongs to which
// item by looking at the key.
//
// Try it:
//   1. Type a note next to "Milk" and a different one next to "Eggs".
//   2. With "Use index as key" ON, tap "Add to top".
//      The notes stay in rows 1 and 2, so they now sit next to the WRONG items!
//   3. Tap "Reset", turn the switch OFF (keys = ids) and repeat.
//      Each note follows its item. ✅

const START_ITEMS = [
  { id: 'milk', label: '🥛 Milk' },
  { id: 'eggs', label: '🥚 Eggs' },
];
const EXTRA_ITEMS = ['🍞 Bread', '🧀 Cheese', '🍎 Apples', '☕ Coffee'];
let nextId = 1; // only ever goes up, so ids never repeat

export default function KeyBugDemo() {
  const [items, setItems] = useState(START_ITEMS);
  const [useIndexKeys, setUseIndexKeys] = useState(true);
  // Bumping this number changes the key of the wrapper View below, which
  // makes React throw away the old rows (and their typed text) and start fresh.
  const [resetCount, setResetCount] = useState(0);

  function addToTop() {
    const label = EXTRA_ITEMS[items.length % EXTRA_ITEMS.length];
    // The id is created once, at the moment the item is CREATED.
    const newItem = { id: `item-${nextId++}`, label };
    setItems([newItem, ...items]);
  }

  function reset() {
    setItems(START_ITEMS);
    setResetCount(resetCount + 1);
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>The index-key bug</Text>

      <View style={styles.switchRow}>
        <Text>Use index as key {useIndexKeys ? '❌' : '(off: using ids ✅)'}</Text>
        <Switch value={useIndexKeys} onValueChange={setUseIndexKeys} />
      </View>

      {/* Changing a key on purpose is a handy way to reset a component. */}
      <View key={resetCount} style={styles.list}>
        {items.map((item, index) => (
          // Pick the key based on the switch. Same JSX, different keys.
          <View key={useIndexKeys ? index : item.id} style={styles.row}>
            <Text style={styles.label}>{item.label}</Text>
            <TextInput style={styles.input} placeholder="type a note…" />
          </View>
        ))}
      </View>

      <View style={styles.buttons}>
        <Button title="Add to top" onPress={addToTop} />
        <Button title="Reset" color="#c0392b" onPress={reset} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  list: {
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  label: {
    width: 100,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  buttons: {
    flexDirection: 'row',
    gap: 8,
  },
});
