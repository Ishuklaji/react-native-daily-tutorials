import { StyleSheet, Text, View } from 'react-native';

// EARLY RETURN: a component may return null, which renders nothing at all.
// This is the cleanest way to say "in this situation, don't show me".

const SALE_DAYS = [5, 6]; // Friday and Saturday (getDay(): 0 = Sunday ... 6 = Saturday)

export default function SaleBanner() {
  const today = new Date().getDay();
  const isSaleDay = SALE_DAYS.includes(today);

  // Guard clause: leave early when there is nothing to show.
  // Want to see the banner on any day? Change SALE_DAYS to [0, 1, 2, 3, 4, 5, 6].
  if (!isSaleDay) {
    return null;
  }

  return (
    <View style={styles.banner}>
      <Text style={styles.text}>📣 Weekend sale: 20% off everything!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: '#fef3c7',
    borderColor: '#f59e0b',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  text: {
    color: '#92400e',
    fontWeight: '600',
    textAlign: 'center',
  },
});
