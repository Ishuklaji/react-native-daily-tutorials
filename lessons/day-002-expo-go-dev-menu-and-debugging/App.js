import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Platform } from 'react-native';

// Day 2: a small "debugging playground".
// Run it with `npx expo start`, open it in Expo Go, then try each button
// while watching BOTH the phone and the terminal.

// Try this: change this text and save. Fast Refresh updates the screen
// WITHOUT resetting the counter below, because state is preserved.
const GREETING = 'Debugging playground 🛠️';

export default function App() {
  const [count, setCount] = useState(0);

  // 1. console.log: prints to the terminal running `npx expo start`
  //    (and to React Native DevTools if it is open, press `j`).
  const handleLog = () => {
    const next = count + 1;
    setCount(next);
    console.log('Button pressed! count is now', next, 'on', Platform.OS);
  };

  // 2. console.warn: also shows a yellow LogBox notification at the
  //    bottom of the app screen (development builds only).
  const handleWarn = () => {
    console.warn('This is a warning. Tap the yellow box to see details.');
  };

  // 3. console.error: shows a red LogBox notification. The app keeps running.
  const handleError = () => {
    try {
      // Calling a method on undefined throws a TypeError
      const user = undefined;
      user.getName();
    } catch (err) {
      console.error('Caught an error:', err.message);
    }
  };

  // 4. An UNCAUGHT error: shows the full-screen red error overlay.
  //    Dismiss it, or fix the code and save to recover.
  const handleCrash = () => {
    throw new Error('Crashed on purpose (Day 2 demo)');
  };

  // 5. `debugger` pauses here ONLY when React Native DevTools is open
  //    (press `j` in the terminal). Otherwise it is ignored.
  const handleDebugger = () => {
    const snapshot = { count, platform: Platform.OS, time: new Date().toISOString() };
    debugger; // inspect `snapshot` in the DevTools Sources/Scope panel
    console.log('Snapshot:', snapshot);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{GREETING}</Text>
      <Text style={styles.subtitle}>Running on: {Platform.OS}</Text>
      <Text style={styles.counter}>Count: {count}</Text>

      <View style={styles.buttons}>
        <Button title="1. console.log + count" onPress={handleLog} />
        <Button title="2. console.warn" onPress={handleWarn} />
        <Button title="3. console.error (caught)" onPress={handleError} />
        <Button title="4. Uncaught error (red screen)" color="#d33" onPress={handleCrash} />
        <Button title="5. debugger statement" onPress={handleDebugger} />
      </View>

      <Text style={styles.hint}>
        Shake your phone (or press m in the terminal) to open the dev menu.
      </Text>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7ff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1e1e2f',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
  },
  counter: {
    fontSize: 20,
    marginVertical: 20,
  },
  buttons: {
    gap: 10, // space between the buttons
    alignSelf: 'stretch',
  },
  hint: {
    marginTop: 24,
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
  },
});
