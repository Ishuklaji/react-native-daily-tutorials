import { StyleSheet, Text, View } from 'react-native';

// Classic real-world uses: perfect centering and a space-between toolbar.
export default function CenterDemo() {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Centered and toolbar</Text>

      {/* Center on both axes: justifyContent + alignItems = 'center' */}
      <View style={styles.centerBox}>
        <Text style={styles.centerText}>Dead center</Text>
      </View>

      {/* Row with space-between: title left, action right */}
      <View style={styles.toolbar}>
        <Text style={styles.toolbarTitle}>Inbox</Text>
        <Text style={styles.toolbarAction}>Edit</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 16 },
  heading: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  centerBox: {
    height: 120,
    backgroundColor: '#fde68a',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerText: { fontWeight: '600' },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#e0e7ff',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
  },
  toolbarTitle: { fontSize: 18, fontWeight: 'bold' },
  toolbarAction: { color: '#4f46e5', fontWeight: '600' },
});
