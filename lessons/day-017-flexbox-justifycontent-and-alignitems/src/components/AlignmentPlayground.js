import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const JUSTIFY = ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'];
const ALIGN = ['flex-start', 'center', 'flex-end', 'stretch'];
const COLORS = ['#ef4444', '#f59e0b', '#22c55e'];

// Small row of buttons used to pick one value from a list.
function Picker({ label, options, value, onChange }) {
  return (
    <View style={styles.pickerBlock}>
      <Text style={styles.pickerLabel}>{label}</Text>
      <View style={styles.chips}>
        {options.map((opt) => (
          <Pressable
            key={opt}
            onPress={() => onChange(opt)}
            style={[styles.chip, value === opt && styles.chipActive]}
            accessibilityRole="button"
          >
            <Text style={[styles.chipText, value === opt && styles.chipTextActive]}>{opt}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export default function AlignmentPlayground() {
  const [justify, setJustify] = useState('flex-start');
  const [align, setAlign] = useState('flex-start');
  const [direction, setDirection] = useState('row');

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Playground</Text>
      <Picker label="flexDirection" options={['row', 'column']} value={direction} onChange={setDirection} />
      <Picker label="justifyContent (main axis)" options={JUSTIFY} value={justify} onChange={setJustify} />
      <Picker label="alignItems (cross axis)" options={ALIGN} value={align} onChange={setAlign} />

      <View
        style={[
          styles.box,
          { flexDirection: direction, justifyContent: justify, alignItems: align },
        ]}
      >
        {COLORS.map((color, i) => (
          <View
            key={color}
            // With 'stretch' the cross-axis size must be unset, so only
            // give a fixed size on the main axis.
            style={[
              styles.item,
              { backgroundColor: color },
              align !== 'stretch' && { width: 50, height: 50 },
              align === 'stretch' && (direction === 'row' ? { width: 50 } : { height: 50 }),
            ]}
          >
            <Text style={styles.itemText}>{i + 1}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 16 },
  heading: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  pickerBlock: { marginBottom: 8 },
  pickerLabel: { fontSize: 13, color: '#475569', marginBottom: 4 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 16, backgroundColor: '#e2e8f0' },
  chipActive: { backgroundColor: '#4f46e5' },
  chipText: { fontSize: 12, color: '#1e293b' },
  chipTextActive: { color: 'white' },
  box: { height: 220, backgroundColor: '#e0e7ff', padding: 8, borderRadius: 8, marginTop: 8 },
  item: { alignItems: 'center', justifyContent: 'center' },
  itemText: { color: 'white', fontWeight: 'bold' },
});
