import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import cardStyles from './cardStyles';

// The modes we let the user try. We render the buttons with map + key (Day 10).
const MODES = ['cover', 'contain', 'stretch', 'center'];

export default function ResizeModeDemo() {
  const [mode, setMode] = useState('cover'); // state from Day 8

  return (
    <View style={cardStyles.card}>
      <Text style={cardStyles.title}>resizeMode</Text>
      <Text style={cardStyles.note}>
        A wide 2:1 photo inside a square 200 x 200 box. Current mode: {mode}
      </Text>
      <View style={styles.row}>
        {MODES.map((m) => (
          <Pressable
            key={m}
            onPress={() => setMode(m)}
            style={[styles.btn, m === mode && styles.btnActive]}
          >
            <Text style={m === mode ? styles.txtActive : styles.txt}>{m}</Text>
          </Pressable>
        ))}
      </View>
      {/* resizeMode as a prop works everywhere; a gray box shows the gaps */}
      <View style={styles.box}>
        <Image
          source={{ uri: 'https://picsum.photos/id/1011/600/300' }}
          style={styles.img}
          resizeMode={mode}
          accessibilityLabel="Sample landscape photo"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 },
  btn: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 16, backgroundColor: '#e0e7ff', marginRight: 8, marginBottom: 8 },
  btnActive: { backgroundColor: '#4f46e5' },
  txt: { color: '#3730a3' },
  txtActive: { color: 'white' },
  box: { width: 200, height: 200, backgroundColor: '#d1d5db' },
  img: { width: '100%', height: '100%' },
});
