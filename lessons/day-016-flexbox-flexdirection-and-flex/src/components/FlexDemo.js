import { StyleSheet, Text, View } from 'react-native';

// Shows how `flex` shares leftover space between siblings.
export default function FlexDemo() {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>flex: 1 / 2 / 1 in a row</Text>
      <View style={styles.row}>
        {/* Space is split 1 : 2 : 1 */}
        <View style={[styles.cell, { flex: 1, backgroundColor: '#38bdf8' }]}>
          <Text style={styles.text}>1</Text>
        </View>
        <View style={[styles.cell, { flex: 2, backgroundColor: '#818cf8' }]}>
          <Text style={styles.text}>2</Text>
        </View>
        <View style={[styles.cell, { flex: 1, backgroundColor: '#f472b6' }]}>
          <Text style={styles.text}>1</Text>
        </View>
      </View>

      <Text style={[styles.heading, styles.gap]}>Fixed + flexible</Text>
      <View style={styles.row}>
        {/* Fixed width box, the other fills the rest. */}
        <View style={[styles.cell, { width: 80, backgroundColor: '#fb923c' }]}>
          <Text style={styles.text}>80</Text>
        </View>
        <View style={[styles.cell, { flex: 1, backgroundColor: '#34d399' }]}>
          <Text style={styles.text}>flex: 1</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', borderRadius: 12, padding: 16 },
  heading: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  gap: { marginTop: 20 },
  row: { flexDirection: 'row', height: 80 },
  cell: { alignItems: 'center', justifyContent: 'center' },
  text: { color: 'white', fontWeight: 'bold' },
});
