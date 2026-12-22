// Day 11 · Exercise 3 solution: a receipt built only from View and Text.
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

const ITEMS = [
  { id: 'r1', name: 'Cappuccino', price: 3.2 },
  { id: 'r2', name: 'Croissant', price: 2.5 },
  { id: 'r3', name: 'Orange juice', price: 3.9 },
];

export default function Receipt() {
  const [height, setHeight] = useState(0);
  const total = ITEMS.reduce((sum, item) => sum + item.price, 0);

  return (
    // onLayout runs after the View is measured; we read its height.
    <View style={styles.receipt} onLayout={(e) => setHeight(Math.round(e.nativeEvent.layout.height))}>
      <Text style={styles.shop}>☕ Corner Café</Text>

      {ITEMS.map((item) => (
        <View key={item.id} style={styles.row}>
          <Text>{item.name}</Text>
          <Text>${item.price.toFixed(2)}</Text>
        </View>
      ))}

      {/* Dashed divider: a border on one side of an empty View */}
      <View style={styles.dashed} />

      <View style={styles.row}>
        <Text style={styles.bold}>Total</Text>
        <Text style={styles.bold}>${total.toFixed(2)}</Text>
      </View>

      {/* selectable lets the user long-press and copy the text */}
      <Text selectable style={styles.order}>
        Order #A-20481
      </Text>

      <Text style={styles.meta}>Receipt height: {height} points</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  receipt: { backgroundColor: 'white', padding: 16, borderRadius: 8, gap: 6 },
  shop: { textAlign: 'center', fontSize: 18, fontWeight: 'bold', marginBottom: 6 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  dashed: { borderBottomWidth: 1, borderStyle: 'dashed', borderColor: '#9ca3af', marginVertical: 4 },
  bold: { fontWeight: 'bold', fontSize: 16 },
  order: { textAlign: 'center', color: '#6b7280', marginTop: 6 },
  meta: { textAlign: 'center', fontSize: 12, color: '#9ca3af' },
});
