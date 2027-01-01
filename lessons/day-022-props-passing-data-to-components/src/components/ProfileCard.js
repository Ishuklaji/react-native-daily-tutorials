import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Badge from './Badge';

// Props: name (string), role (string), age (number), isOnline (boolean).
// Props are read-only: a component must never modify them.
export default function ProfileCard({ name, role = 'Member', age, isOnline = false }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.detail}>{role} · {age} years old</Text>
      {/* Props can be passed on to other components. */}
      <Badge label={isOnline ? 'Online' : 'Offline'} color={isOnline ? '#16a34a' : '#64748b'} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', borderRadius: 12, padding: 16, gap: 6, elevation: 2,
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  name: { fontSize: 18, fontWeight: '700' },
  detail: { color: '#475569' },
});
