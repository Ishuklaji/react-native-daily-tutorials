import { StyleSheet, Text, View } from 'react-native';

// A gallery of things you can (and can't) put inside { } in JSX.
// No state here: everything is computed from these constants.

const user = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  points: 1250,
  nickname: '', // empty string: a "falsy" value
  streak: 0, // zero: also falsy, but a perfectly valid number
};

function initials(person) {
  return person.firstName[0] + person.lastName[0];
}

export default function ExpressionsCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Expressions gallery</Text>

      {/* Variables and object properties */}
      <Text>Name: {user.firstName} {user.lastName}</Text>

      {/* Template literals */}
      <Text>{`Full name: ${user.firstName} ${user.lastName}`}</Text>

      {/* Function calls and methods */}
      <Text>Initials: {initials(user)}</Text>
      <Text>Points: {user.points.toLocaleString()}</Text>

      {/* Math */}
      <Text>Points × 2 = {user.points * 2}</Text>

      {/* || vs ?? for fallbacks:
          ||  replaces ANY falsy value ('' , 0, null, undefined, false)
          ??  replaces ONLY null and undefined */}
      <Text>Nickname: {user.nickname || 'not set'}</Text>
      <Text>Streak with ||: {user.streak || 'none'}  ← wrong, 0 is a real streak!</Text>
      <Text>Streak with ??: {user.streak ?? 'none'} days</Text>

      {/* Booleans, null and undefined render NOTHING.
          The line below shows just "Visible:" with nothing after it. */}
      <Text>Visible: {true}{false}{null}{undefined}</Text>

      {/* To show a boolean, turn it into a string first */}
      <Text>Is admin: {String(false)}</Text>

      {/* Objects can't be rendered directly. This would crash:
            <Text>{user}</Text>
          Error: "Objects are not valid as a React child".
          Render a property, or JSON.stringify it while debugging: */}
      <Text style={styles.code}>{JSON.stringify({ points: user.points })}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    gap: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  code: {
    color: '#4f46e5',
  },
});
