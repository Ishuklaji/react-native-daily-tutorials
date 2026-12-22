import { useState } from 'react';
import { Button, Image, Text, View } from 'react-native';
import card from './cardStyles';

const photo = { uri: 'https://picsum.photos/id/1015/600/300' }; // 2:1 photo
const MODES = ['cover', 'contain', 'stretch'];

export default function SizingDemo() {
  const [mode, setMode] = useState('cover');

  return (
    <View style={card.card}>
      <Text style={card.title}>Fitting a 2:1 photo into a square</Text>
      <Text style={card.note}>resizeMode decides how (Day 13 goes deeper). Current: {mode}</Text>

      <View style={{ flexDirection: 'row', marginBottom: 12 }}>
        {MODES.map((m) => (
          <View key={m} style={{ marginRight: 8 }}>
            <Button title={m} onPress={() => setMode(m)} />
          </View>
        ))}
      </View>

      {/* Fixed square box with a gray background so contain's gaps are visible */}
      <Image
        source={photo}
        resizeMode={mode}
        style={{ width: 200, height: 200, backgroundColor: '#e5e7eb' }}
      />

      <Text style={[card.title, { marginTop: 16 }]}>Keep the aspect ratio</Text>
      {/* Give a width and aspectRatio; height is calculated: 300 / 2 = 150 */}
      <Image source={photo} style={{ width: 300, aspectRatio: 2 }} />
    </View>
  );
}
