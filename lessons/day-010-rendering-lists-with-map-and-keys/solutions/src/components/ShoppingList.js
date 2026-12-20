// Day 10 · Exercise 1 solution: shopping list with map, keys and filter.
import { StyleSheet, Text, View } from 'react-native';

const ITEMS = [
  { id: 's1', name: 'Apples', quantity: 6, bought: true },
  { id: 's2', name: 'Rice', quantity: 1, bought: false },
  { id: 's3', name: 'Eggs', quantity: 12, bought: true },
  { id: 's4', name: 'Tomatoes', quantity: 4, bought: false },
  { id: 's5', name: 'Milk', quantity: 2, bought: true },
];

export default function ShoppingList() {
  // filter(...).length counts how many items pass the test.
  const boughtCount = ITEMS.filter((item) => item.bought).length;
  const allDone = boughtCount === ITEMS.length;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Shopping list</Text>

      {ITEMS.map((item) => (
        // id is stable and unique, so it's the key.
        <Text key={item.id} style={[styles.row, item.bought && styles.bought]}>
          {item.bought ? '✅' : '⬜'} {item.name} × {item.quantity}
        </Text>
      ))}

      <Text style={styles.summary}>
        {boughtCount} of {ITEMS.length} bought
      </Text>
      {allDone && <Text style={styles.done}>All done 🎉</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', padding: 16, borderRadius: 12, gap: 6 },
  title: { fontSize: 18, fontWeight: '600' },
  row: { fontSize: 16 },
  bought: { color: '#888', textDecorationLine: 'line-through' },
  summary: { marginTop: 6, fontWeight: '600' },
  done: { color: '#16a34a', fontWeight: 'bold' },
});
