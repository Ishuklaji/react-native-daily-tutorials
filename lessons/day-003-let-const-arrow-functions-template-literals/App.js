import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';

// Day 3: the same modern JS features, inside a real React Native app.
// Paste into your playground app's App.js and run `npx expo start`.

// const: values that never get reassigned (most things!)
const APP_NAME = 'Day 3 Playground';
const GOAL = 5;

// Arrow function with an implicit return + a template literal.
// It's a plain helper, defined outside the component.
const progressLabel = (done, goal) =>
  `${done} of ${goal} task${goal === 1 ? '' : 's'} done (${Math.round((done / goal) * 100)}%)`;

// Components themselves can be arrow functions too.
const Badge = ({ text }) => (
  <View style={styles.badge}>
    <Text style={styles.badgeText}>{text}</Text>
  </View>
);

export default function App() {
  // `const` here too: we never reassign `done`; React gives us a new
  // value on each render and we change it only through setDone.
  const [done, setDone] = useState(0);

  // Event handlers are almost always arrow functions.
  const handleComplete = () => {
    // `let` because we may change `next` below.
    let next = done + 1;
    if (next > GOAL) {
      next = 0; // wrap around back to 0
    }
    setDone(next);
    console.log(`Completed! done is now ${next}`); // shows in the terminal
  };

  const handleReset = () => setDone(0); // one-liner arrow

  // A template literal can build any string, including a status message.
  const status = done === GOAL ? `🎉 All ${GOAL} done!` : `Keep going, ${GOAL - done} to go`;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{APP_NAME}</Text>
      <Badge text={progressLabel(done, GOAL)} />
      <Text style={styles.status}>{status}</Text>

      <View style={styles.buttons}>
        <Button title="Complete a task" onPress={handleComplete} />
        {/* Inline arrow: fine for small handlers */}
        <Button title="Reset" color="#c0392b" onPress={() => handleReset()} />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  badge: {
    backgroundColor: '#e8f0fe',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    marginBottom: 12,
  },
  badgeText: {
    color: '#1a56db',
    fontWeight: '600',
  },
  status: {
    fontSize: 16,
    marginBottom: 24,
  },
  buttons: {
    gap: 12,
  },
});
