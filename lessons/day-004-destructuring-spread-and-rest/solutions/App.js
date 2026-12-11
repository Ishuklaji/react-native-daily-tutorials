import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';

// Day 4 · Exercise 3 solution: Rename button, Total badges label, PrimaryButton.
// Paste into your playground app's App.js and run `npx expo start`.

const INITIAL_PROFILE = {
  name: 'Ada',
  level: 1,
  stats: { xp: 0, streak: 0 },
  badges: ['Newcomer'],
};

// 1) Destructuring props right in the parameter list, with a default.
// 2) Rest (...textProps) collects any other props, and spread passes
//    them on to the real <Text> (e.g. numberOfLines below).
// PrimaryButton: destructure title, collect the rest, always force the brand color.
const PrimaryButton = ({ title, ...buttonProps }) => (
  <Button {...buttonProps} title={title} color="#1a56db" />
);

const Label = ({ title, value = '—', ...textProps }) => (
  <Text style={styles.label} {...textProps}>
    {title}: <Text style={styles.value}>{value}</Text>
  </Text>
);

export default function App() {
  // Array destructuring: useState returns [value, setter].
  const [profile, setProfile] = useState(INITIAL_PROFILE);

  // Object destructuring (including nested) to read state easily.
  const {
    name,
    level,
    badges,
    stats: { xp, streak },
  } = profile;

  // Array destructuring + rest: newest badge first, then the others.
  const [latestBadge, ...olderBadges] = [...badges].reverse();

  const handleEarnXp = () => {
    // Spread to update immutably: copy profile, copy stats, change xp.
    setProfile((prev) => ({
      ...prev,
      stats: { ...prev.stats, xp: prev.stats.xp + 10, streak: prev.stats.streak + 1 },
    }));
  };

  const handleLevelUp = () => {
    setProfile((prev) => ({
      ...prev,
      level: prev.level + 1,
      // Spread the old array and add a new badge at the end.
      badges: [...prev.badges, `Level ${prev.level + 1}`],
    }));
  };

  // Spread copies the profile and replaces only name.
  const handleRename = () => setProfile((prev) => ({ ...prev, name: 'Grace' }));

  const handleReset = () => setProfile(INITIAL_PROFILE);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hi, {name}!</Text>

      <View style={styles.card}>
        <Label title="Level" value={level} />
        <Label title="XP" value={xp} />
        <Label title="Streak" value={`${streak} 🔥`} />
        <Label title="Total badges" value={badges.length} />
        <Label title="Latest badge" value={latestBadge} />
        {/* numberOfLines isn't a Label prop: rest + spread forward it to Text */}
        <Label title="Older badges" value={olderBadges.join(', ') || undefined} numberOfLines={1} />
      </View>

      <View style={styles.buttons}>
        <PrimaryButton title="Earn 10 XP" onPress={handleEarnXp} />
        <PrimaryButton title="Level up" onPress={handleLevelUp} />
        <PrimaryButton title="Rename" onPress={handleRename} disabled={name === 'Grace'} />
        <Button title="Reset" color="#c0392b" onPress={handleReset} />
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
  card: {
    alignSelf: 'stretch',
    backgroundColor: '#f4f6fb',
    borderRadius: 12,
    padding: 16,
    gap: 6,
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    color: '#555',
  },
  value: {
    color: '#111',
    fontWeight: '600',
  },
  buttons: {
    gap: 12,
  },
});
