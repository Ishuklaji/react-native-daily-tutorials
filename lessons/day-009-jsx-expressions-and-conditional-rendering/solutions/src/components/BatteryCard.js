// Day 9 · Exercise 1 solution: battery indicator with ternary and &&.
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function BatteryCard() {
  const [level, setLevel] = useState(50);

  // Math.min / Math.max keep the level between 0 and 100.
  const change = (amount) => setLevel((prev) => Math.max(0, Math.min(100, prev + amount)));

  const isLow = level < 20;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Battery</Text>

      {/* Ternary: always one of two emojis */}
      <Text style={styles.level}>
        {isLow ? '🪫' : '🔋'} {level}%
      </Text>

      {/* && : the warning or nothing. isLow is a boolean, so no stray 0 can render. */}
      {isLow && <Text style={styles.warning}>Low battery!</Text>}
      {level === 100 && <Text style={styles.full}>Fully charged ⚡</Text>}

      <View style={styles.buttons}>
        <Button title="−10" onPress={() => change(-10)} disabled={level === 0} />
        <Button title="+10" onPress={() => change(10)} disabled={level === 100} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', padding: 16, borderRadius: 12, gap: 8 },
  title: { fontSize: 18, fontWeight: '600' },
  level: { fontSize: 32 },
  warning: { color: '#dc2626', fontWeight: 'bold' },
  full: { color: '#16a34a', fontWeight: 'bold' },
  buttons: { flexDirection: 'row', gap: 8 },
});
