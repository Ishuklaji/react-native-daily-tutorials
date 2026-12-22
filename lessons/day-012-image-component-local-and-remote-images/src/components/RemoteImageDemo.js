import { useState } from 'react';
import { ActivityIndicator, Image, Text, View } from 'react-native';
import card from './cardStyles';

// A REMOTE image is downloaded at runtime. You pass an object with a uri.
// React Native cannot know the size before downloading, so width and height
// are REQUIRED in style, or the image will be invisible (0x0).
const GOOD = { uri: 'https://picsum.photos/id/237/400/300' };
const BAD = { uri: 'https://example.invalid/missing.jpg' };

export default function RemoteImageDemo() {
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  return (
    <View style={card.card}>
      <Text style={card.title}>Remote image</Text>
      <Text style={card.note}>Always set width and height. Handle loading and errors.</Text>

      <View style={{ width: 200, height: 150 }}>
        <Image
          source={GOOD}
          style={{ width: 200, height: 150, borderRadius: 8 }}
          onLoadEnd={() => setLoading(false)}
          accessibilityLabel="A black puppy looking at the camera"
        />
        {loading && (
          <ActivityIndicator style={{ position: 'absolute', top: 65, left: 90 }} />
        )}
      </View>

      <Text style={[card.title, { marginTop: 16 }]}>Broken URL</Text>
      {failed ? (
        <Text style={{ color: '#b91c1c' }}>Could not load the image 😢</Text>
      ) : (
        <Image
          source={BAD}
          style={{ width: 120, height: 80 }}
          onError={() => setFailed(true)} // fires when the download fails
        />
      )}
    </View>
  );
}
