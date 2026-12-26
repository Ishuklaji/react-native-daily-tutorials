import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const DIRECTIONS = ['column', 'row', 'column-reverse', 'row-reverse'];
const COLORS = ['#ef4444', '#f59e0b', '#22c55e'];

// Lets you cycle through every flexDirection value and see the effect.
export default function DirectionDemo() {
  const [index, setIndex] = useState(0);
  const direction = DIRECTIONS[index];

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>flexDirection: {direction}</Text>
      {/* The container's flexDirection decides the main axis. */}
      <View style={[styles.box, { flexDirection: direction }]}>
        {COLORS.map((color, i) => (
          <View key={color} style={[styles.item, { backgroundColor: color }]}>
            <Text style={styles.itemText}>{i + 1}</Text>
          </View>
        ))}
      </View>
      <Pressable
        style={styles.button}
        onPress={() => setIndex((index + 1) % DIRECTIONS.length)}
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>Next direction</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 16 },
  heading: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  box: { height: 200, backgroundColor: '#e0e7ff', padding: 8, borderRadius: 8 },
  item: { width: 50, height: 50, alignItems: 'center', justifyContent: 'center', margin: 4 },
  itemText: { color: 'white', fontWeight: 'bold' },
  button: { backgroundColor: '#4f46e5', padding: 12, borderRadius: 8, marginTop: 12 },
  buttonText: { color: 'white', textAlign: 'center', fontWeight: '600' },
});
