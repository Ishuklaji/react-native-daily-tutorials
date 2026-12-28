import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const TAGS = ['React', 'Native', 'Expo', 'Flexbox', 'Hooks', 'State', 'Props', 'Styles', 'Layout'];

// A row of "tag" chips. With flexWrap: 'wrap' they flow onto new lines
// instead of overflowing; `gap` spaces them without margins.
export default function WrapDemo() {
  const [wrap, setWrap] = useState(true);
  const [gap, setGap] = useState(8);

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>flexWrap + gap</Text>
      <View style={styles.controls}>
        <Pressable style={styles.btn} onPress={() => setWrap((w) => !w)}>
          <Text style={styles.btnText}>flexWrap: {wrap ? 'wrap' : 'nowrap'}</Text>
        </Pressable>
        <Pressable style={styles.btn} onPress={() => setGap((g) => (g >= 24 ? 0 : g + 8))}>
          <Text style={styles.btnText}>gap: {gap}</Text>
        </Pressable>
      </View>
      {/* flexDirection row + flexWrap + gap */}
      <View style={[styles.row, { flexWrap: wrap ? 'wrap' : 'nowrap', gap }]}>
        {TAGS.map((t) => (
          <View key={t} style={styles.tag}>
            <Text style={styles.tagText}>{t}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 16 },
  heading: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  controls: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  btn: { backgroundColor: '#e0e7ff', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  btnText: { color: '#3730a3', fontWeight: '600' },
  row: { flexDirection: 'row', borderWidth: 1, borderColor: '#c7d2fe', padding: 8, overflow: 'hidden' },
  tag: { backgroundColor: '#4f46e5', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 16 },
  tagText: { color: 'white' },
});
