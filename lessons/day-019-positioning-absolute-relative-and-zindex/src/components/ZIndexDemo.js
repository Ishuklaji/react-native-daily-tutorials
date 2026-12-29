import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

// Three overlapping squares. Tap a square to bring it to the front by
// giving it the highest zIndex. Without zIndex, later siblings paint on top.
const BOXES = [
  { id: 'A', color: '#6366f1', left: 0 },
  { id: 'B', color: '#10b981', left: 50 },
  { id: 'C', color: '#f59e0b', left: 100 },
];

export default function ZIndexDemo() {
  const [front, setFront] = useState('A');

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>zIndex</Text>
      <Text style={styles.note}>Tap a square to bring it to the front.</Text>
      <View style={styles.stage}>
        {BOXES.map((b) => (
          <Pressable
            key={b.id}
            onPress={() => setFront(b.id)}
            style={[
              styles.box,
              { backgroundColor: b.color, left: b.left, zIndex: front === b.id ? 10 : 1 },
            ]}
          >
            <Text style={styles.text}>{b.id}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 16 },
  heading: { fontSize: 18, fontWeight: '700' },
  note: { color: '#64748b', marginBottom: 12 },
  stage: { height: 120 },
  box: { position: 'absolute', top: 10, width: 90, height: 90, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  text: { color: 'white', fontSize: 24, fontWeight: 'bold' },
});
