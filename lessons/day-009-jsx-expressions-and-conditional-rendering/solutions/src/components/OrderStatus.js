// Day 9 · Exercise 3 solution: order status with a lookup object.
import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, View } from 'react-native';

// Lookup object: one place that describes every status.
const STATUS_INFO = {
  placed: { label: 'Order placed', emoji: '🧾', color: '#6b7280' },
  shipped: { label: 'On its way', emoji: '🚚', color: '#2563eb' },
  delivered: { label: 'Delivered', emoji: '📦', color: '#16a34a' },
  cancelled: { label: 'Cancelled', emoji: '❌', color: '#dc2626' },
};
const STATUS_ORDER = ['placed', 'shipped', 'delivered', 'cancelled'];

export default function OrderStatus() {
  const [status, setStatus] = useState('placed');

  // Returning null renders nothing at all...
  // ...which also hides the "Next status" button, so the user can never get
  // back. That's the lesson: for a state the user should still understand,
  // a message (like "This order was cancelled") is usually better than null.
  if (status === 'cancelled') {
    return null;
  }

  const info = STATUS_INFO[status];
  const next = STATUS_ORDER[STATUS_ORDER.indexOf(status) + 1];

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Order #1042</Text>
      <Text style={[styles.status, { color: info.color }]}>
        {info.emoji} {info.label}
      </Text>

      {/* Only while shipped */}
      {status === 'shipped' && (
        <Button title="Track package" onPress={() => Alert.alert('Tracking', 'Arriving tomorrow 🚚')} />
      )}

      <Button title="Next status" onPress={() => setStatus(next)} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', padding: 16, borderRadius: 12, gap: 8 },
  title: { fontSize: 18, fontWeight: '600' },
  status: { fontSize: 20, fontWeight: 'bold' },
});
