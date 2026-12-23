import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import cardStyles from './cardStyles';

// ImageBackground works like Image, but it can have children drawn ON TOP.
export default function HeroBanner() {
  return (
    <View style={cardStyles.card}>
      <Text style={cardStyles.title}>ImageBackground</Text>
      <Text style={cardStyles.note}>Text sits on top of a remote photo.</Text>
      <ImageBackground
        source={{ uri: 'https://picsum.photos/id/1015/600/300' }}
        style={styles.banner}        // size the container (remote images need it)
        imageStyle={styles.image}    // style the picture itself (rounded corners)
        resizeMode="cover"
        accessibilityLabel="A river between green hills"
      >
        {/* A semi-transparent layer keeps white text readable */}
        <View style={styles.overlay}>
          <Text style={styles.heading}>Welcome back!</Text>
          <Text style={styles.sub}>Day 13 of 365</Text>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: { width: '100%', height: 160, justifyContent: 'flex-end' },
  image: { borderRadius: 12 },
  overlay: { backgroundColor: 'rgba(0,0,0,0.4)', padding: 12, borderRadius: 12 },
  heading: { color: 'white', fontSize: 22, fontWeight: 'bold' },
  sub: { color: '#e5e7eb' },
});
