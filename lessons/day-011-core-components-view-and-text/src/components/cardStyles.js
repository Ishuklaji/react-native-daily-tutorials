import { StyleSheet } from 'react-native';

// Shared styles for the demo cards, so each component file can focus on
// today's topic. Importing a styles object from another file is just the
// modules you learned on Day 6. StyleSheet itself is Day 14.
export const cardStyles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    gap: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  muted: {
    color: '#6b7280',
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4f46e5',
    textTransform: 'uppercase',
    marginTop: 6,
  },
});
