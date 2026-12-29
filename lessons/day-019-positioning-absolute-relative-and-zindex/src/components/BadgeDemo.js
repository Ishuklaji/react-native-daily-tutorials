import { StyleSheet, Text, View } from 'react-native';

// A notification badge pinned to the top-right corner of an icon box.
// The parent is the reference for `absolute` children, so the badge's
// top/right values are measured from the parent's edges.
export default function BadgeDemo() {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Absolute badge</Text>
      <View style={styles.row}>
        <View style={styles.icon}>
          <Text style={styles.emoji}>✉️</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>3</Text>
          </View>
        </View>
        {/* relative (default) with offsets: nudged from its normal spot,
            but it still takes up its original space in the layout. */}
        <View style={[styles.icon, { top: 10, left: 10, backgroundColor: '#fde68a' }]}>
          <Text style={styles.emoji}>🔔</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 16 },
  heading: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  row: { flexDirection: 'row', gap: 24 },
  icon: { width: 64, height: 64, borderRadius: 12, backgroundColor: '#e0e7ff', alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 28 },
  badge: {
    position: 'absolute',
    top: -6,
    right: -6,
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#ef4444',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: 'white', fontSize: 12, fontWeight: 'bold' },
});
