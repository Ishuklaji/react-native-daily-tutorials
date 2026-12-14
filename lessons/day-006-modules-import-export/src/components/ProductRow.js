// src/components/ProductRow.js
// One component per file, exported as the DEFAULT export.
// (Components get a full lesson on Day 8; today, focus on the import/export lines.)

import { StyleSheet, Text, View, Button } from 'react-native'; // named imports from a package
import { formatPrice } from '../utils/cart'; // named import from OUR file (../ = up one folder)

export default function ProductRow({ product, quantity, onAdd, onRemove }) {
  return (
    <View style={styles.row}>
      <Text style={styles.name}>
        {product.name} · {formatPrice(product.price)}
      </Text>
      <View style={styles.controls}>
        <Button title="−" onPress={onRemove} disabled={quantity === 0} />
        <Text style={styles.qty}>{quantity}</Text>
        <Button title="+" onPress={onAdd} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 16,
    flexShrink: 1,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  qty: {
    minWidth: 20,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
});
