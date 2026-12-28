import { StyleSheet, Text, View } from 'react-native';

// alignSelf lets ONE child override the parent's alignItems.
const ITEMS = [
  { label: 'auto', align: 'auto', color: '#94a3b8' },
  { label: 'flex-start', align: 'flex-start', color: '#f59e0b' },
  { label: 'center', align: 'center', color: '#10b981' },
  { label: 'flex-end', align: 'flex-end', color: '#ef4444' },
  { label: 'stretch', align: 'stretch', color: '#6366f1' },
];

export default function AlignSelfDemo() {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>alignSelf</Text>
      <Text style={styles.note}>Parent has alignItems: 'flex-start'.</Text>
      <View style={styles.box}>
        {ITEMS.map((i) => (
          // 'stretch' only works because these boxes have no fixed width.
          <View key={i.label} style={[styles.item, { backgroundColor: i.color, alignSelf: i.align }]}>
            <Text style={styles.text}>{i.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 16 },
  heading: { fontSize: 18, fontWeight: '700' },
  note: { color: '#64748b', marginVertical: 8 },
  box: { alignItems: 'flex-start', gap: 6, backgroundColor: '#f1f5f9', padding: 8, borderRadius: 8 },
  item: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 6 },
  text: { color: 'white', fontWeight: '600' },
});
