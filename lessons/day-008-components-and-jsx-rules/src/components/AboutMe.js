import { StyleSheet, Text, View } from 'react-native';
import Avatar from './Avatar'; // same folder -> './'

// AboutMe is built from smaller pieces: an Avatar plus some Text.
// This is called COMPOSITION, and it's how every React Native app is built.

// A "private" helper component. It isn't exported, so only this file can use it.
// Notice it is defined OUTSIDE AboutMe, never inside it (see the README).
function Bio() {
  // Rule: return ONE root element. We want two Text siblings but no extra
  // box around them, so we wrap them in a FRAGMENT: <> ... </>.
  // A Fragment groups elements without adding a View to the screen.
  return (
    <>
      <Text style={styles.name}>Your Name</Text>
      <Text style={styles.bio}>Learning React Native one day at a time.</Text>
    </>
  );
}

export default function AboutMe() {
  return (
    <View style={styles.card}>
      <Avatar />
      {/* A View groups Bio's two Text lines so they sit next to the avatar */}
      <View style={styles.textBox}>
        <Bio />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', // children side by side (Flexbox: Day 16)
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
  },
  textBox: {
    flex: 1, // take the remaining width so long text wraps
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e1e2f',
  },
  bio: {
    color: '#666',
    marginTop: 2,
  },
});
