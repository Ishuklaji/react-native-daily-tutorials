import { StyleSheet, Text, View } from 'react-native';

// A tiny, single-purpose component. Small components are easy to read,
// test and reuse. AboutMe uses this one: components can contain components.
//
// For now it always shows the same emoji. On Day 22 you'll learn PROPS,
// which let the parent say WHICH emoji to show: <Avatar emoji="🐱" />.
export default function Avatar() {
  return (
    <View style={styles.circle}>
      <Text style={styles.emoji}>🧑‍💻</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    width: 64,
    height: 64,
    borderRadius: 32, // half the width -> a perfect circle
    backgroundColor: '#e0e7ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 32,
  },
});
