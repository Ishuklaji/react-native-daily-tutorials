import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';

// Day 5 · Exercise 3 solution: quantities, a +1 button, and "Clear cart".
// Paste into your playground app's App.js and run `npx expo start`.
//
// A tiny shopping list:
//   - map    renders each item, and updates one item immutably
//   - filter shows "All" / "To buy" / "In cart", and removes items
//   - reduce totals the price of everything in the cart

const INITIAL_ITEMS = [
  { id: 'i1', name: 'Coffee beans', price: 8.5, inCart: false, qty: 1 },
  { id: 'i2', name: 'Oat milk', price: 2.75, inCart: true, qty: 1 },
  { id: 'i3', name: 'Bananas', price: 1.2, inCart: false, qty: 1 },
  { id: 'i4', name: 'Bread', price: 3.4, inCart: true, qty: 1 },
];

// Each filter is just a function we can hand to .filter()
const FILTERS = {
  All: () => true,
  'To buy': (item) => !item.inCart,
  'In cart': (item) => item.inCart,
};

export default function App() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [filterName, setFilterName] = useState('All');

  // filter: derive the visible list from state (don't store it separately).
  const visibleItems = items.filter(FILTERS[filterName]);

  // filter + reduce: total price of what's in the cart.
  const cartTotal = items
    .filter((item) => item.inCart)
    .reduce((sum, item) => sum + item.price * item.qty, 0);

  // reduce to a number: how many items are in the cart.
  const cartCount = items.reduce((count, item) => count + (item.inCart ? item.qty : 0), 0);

  // map: update ONE item immutably, keep the others as they are.
  const toggleItem = (id) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, inCart: !item.inCart } : item))
    );
  };

  // map + spread: increase ONE item's quantity.
  const increaseQty = (id) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item)));
  };

  // filter: remove every item that is in the cart.
  const clearCart = () => {
    setItems((prev) => prev.filter((item) => !item.inCart));
  };

  // filter: remove an item by keeping everything else.
  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shopping list</Text>

      {/* map over the filter NAMES to render one button per filter */}
      <View style={styles.filters}>
        {Object.keys(FILTERS).map((name) => (
          <Button
            key={name}
            title={name}
            color={name === filterName ? '#1a56db' : '#999'}
            onPress={() => setFilterName(name)}
          />
        ))}
      </View>

      <View style={styles.card}>
        {visibleItems.length === 0 && <Text style={styles.empty}>Nothing here 🎉</Text>}

        {/* map over DATA to produce ELEMENTS. Every element needs a unique key. */}
        {visibleItems.map((item) => (
          <View key={item.id} style={styles.row}>
            <Text style={[styles.itemName, item.inCart && styles.inCart]}>
              {item.inCart ? '🛒' : '⬜'} {item.name} × {item.qty} · ${(item.price * item.qty).toFixed(2)}
            </Text>
            <View style={styles.rowButtons}>
              <Button title="+1" onPress={() => increaseQty(item.id)} />
              <Button title={item.inCart ? 'Undo' : 'Add'} onPress={() => toggleItem(item.id)} />
              <Button title="✕" color="#c0392b" onPress={() => removeItem(item.id)} />
            </View>
          </View>
        ))}
      </View>

      <Text style={styles.total}>
        {cartCount} in cart · Total ${cartTotal.toFixed(2)}
      </Text>
      <Button title="Clear cart" color="#c0392b" onPress={clearCart} disabled={cartCount === 0} />
      <Button title="Reset list" onPress={() => setItems(INITIAL_ITEMS)} />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  filters: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  card: {
    alignSelf: 'stretch',
    backgroundColor: '#f4f6fb',
    borderRadius: 12,
    padding: 12,
    gap: 8,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowButtons: {
    flexDirection: 'row',
    gap: 4,
  },
  itemName: {
    fontSize: 16,
    color: '#111',
    flexShrink: 1,
  },
  inCart: {
    color: '#888',
    textDecorationLine: 'line-through',
  },
  empty: {
    textAlign: 'center',
    color: '#888',
  },
  total: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
});
