import { Image, Text, View } from 'react-native';
import card from './cardStyles';

// A LOCAL image is bundled inside your app. You load it with require().
// The path must be a fixed string (no variables) so the bundler can find it.
// Every new Expo app ships with assets/icon.png, so this works out of the box.
const icon = require('../../assets/icon.png');

export default function LocalImageDemo() {
  return (
    <View style={card.card}>
      <Text style={card.title}>Local image</Text>
      <Text style={card.note}>
        require() images know their own size, so they show even without width/height.
      </Text>
      {/* No style: React Native uses the file's real size. */}
      <Image source={icon} style={{ width: 96, height: 96, borderRadius: 16 }} />
      <Text style={card.caption}>source={'{require("./icon.png")}'}</Text>
    </View>
  );
}
