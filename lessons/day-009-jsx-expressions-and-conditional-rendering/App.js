import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';

// Day 9: JSX expressions and conditional rendering.
// Copy App.js AND the src/ folder into your playground app, then run
// `npx expo start`.
import ExpressionsCard from './src/components/ExpressionsCard';
import WeatherCard from './src/components/WeatherCard';
import SaleBanner from './src/components/SaleBanner';

// A LOOKUP OBJECT: maps each plan to what we want to show.
// Defined outside the component because it never changes.
const PLAN_INFO = {
  free: { label: 'Free', color: '#6b7280' },
  pro: { label: 'Pro ⭐', color: '#7c3aed' },
  team: { label: 'Team 👥', color: '#0891b2' },
};
const PLAN_ORDER = ['free', 'pro', 'team'];

export default function App() {
  // useState (first seen on Day 1) holds values that can change.
  // When a setter is called, React re-runs App() and every { } expression
  // below is evaluated again with the new values. That's what makes
  // conditional rendering "live".
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [plan, setPlan] = useState('free');

  // Normal JavaScript BEFORE the return: statements (if, const...) are fine here.
  const planInfo = PLAN_INFO[plan];
  const nextPlan = PLAN_ORDER[(PLAN_ORDER.indexOf(plan) + 1) % PLAN_ORDER.length];

  // You can store JSX in a variable and decide what goes in it with if/else.
  let greeting;
  if (!isLoggedIn) {
    greeting = <Text style={styles.muted}>You are browsing as a guest.</Text>;
  } else if (unreadCount === 0) {
    greeting = <Text>Welcome back, Ada! You're all caught up. ✅</Text>;
  } else {
    // Template literal + ternary for "1 message" vs "2 messages".
    greeting = (
      <Text>
        {`Welcome back, Ada! You have ${unreadCount} new message${unreadCount === 1 ? '' : 's'}.`}
      </Text>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Day 9: Conditions</Text>

        {/* TERNARY: always shows ONE of two things. */}
        <Text style={styles.subtitle}>{isLoggedIn ? '🟢 Logged in' : '⚪ Logged out'}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Component that renders nothing (returns null) on some days. */}
        <SaleBanner />

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Account</Text>

          {/* A JSX variable chosen with if / else if / else above. */}
          {greeting}

          {/* LOGICAL AND: show the badge, or nothing.
              Note "unreadCount > 0" and NOT just "unreadCount":
              with 0 on the left, && would return 0, and a bare 0 inside a
              View crashes React Native ("Text strings must be rendered
              within a <Text> component"). Try it in exercise 2! */}
          {isLoggedIn && unreadCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{unreadCount}</Text>
            </View>
          )}

          {/* Conditional STYLE: a ternary inside the style array. */}
          {isLoggedIn && (
            <Text style={[styles.plan, { color: planInfo.color }]}>
              Plan: {planInfo.label}
              {/* Extra text only for paid plans */}
              {plan !== 'free' && ' · thanks for supporting us!'}
            </Text>
          )}

          {/* Ternary that switches between two sets of buttons. */}
          {isLoggedIn ? (
            <View style={styles.buttons}>
              <Button title="+1 message" onPress={() => setUnreadCount(unreadCount + 1)} />
              <Button title="Read all" onPress={() => setUnreadCount(0)} />
              <Button title={`Switch to ${PLAN_INFO[nextPlan].label}`} onPress={() => setPlan(nextPlan)} />
              <Button title="Log out" color="#c0392b" onPress={() => setIsLoggedIn(false)} />
            </View>
          ) : (
            <View style={styles.buttons}>
              <Button title="Log in" onPress={() => setIsLoggedIn(true)} />
            </View>
          )}
        </View>

        <WeatherCard />
        <ExpressionsCard />
      </ScrollView>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f5f7ff',
  },
  header: {
    backgroundColor: '#4f46e5',
    paddingTop: 64,
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#e0e7ff',
    marginTop: 4,
  },
  content: {
    padding: 16,
    gap: 16,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  muted: {
    color: '#888',
  },
  badge: {
    alignSelf: 'flex-start', // shrink to fit its content
    backgroundColor: '#ef4444',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  badgeText: {
    color: 'white',
    fontWeight: 'bold',
  },
  plan: {
    fontWeight: '600',
  },
  buttons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
});
