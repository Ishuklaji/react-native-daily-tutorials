import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Props are the function's single argument; we destructure them.
// `color` falls back to a default value when not provided.
export default function Badge({ label, color = '#2563eb' }) {
  return (
    <View style={[styles.badge, { backgroundColor: color }]}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  text: { color: 'white', fontWeight: '600' },
});
