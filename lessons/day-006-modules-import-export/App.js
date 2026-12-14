import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';

// Day 6: splitting an app into modules.
// Copy App.js AND the whole src/ folder into your playground app
// (src/ goes next to App.js), then run `npx expo start`.
//
// Every import line in this project is one of three shapes:
//   package import   import { useState } from 'react';
//   default import   import PRODUCTS from './src/data/products';
//   named imports    import { addToCart, removeFromCart } from './src/utils/cart';
//
// In Expo / React Native you can leave off the `.js` extension:
// the bundler (Metro) finds the file for you. Node needs it written out.

import PRODUCTS from './src/data/products'; // default import: we choose the name
import ProductRow from './src/components/ProductRow'; // default import of a component
import CartSummary from './src/components/CartSummary';
import { addToCart, removeFromCart } from './src/utils/cart'; // named imports: names must match

export default function App() {
  // cart = { [productId]: quantity }, e.g. { p1: 2 }
  const [cart, setCart] = useState({});

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Corner shop</Text>

      <View style={styles.card}>
        {PRODUCTS.map((product) => (
          <ProductRow
            key={product.id}
            product={product}
            quantity={cart[product.id] ?? 0}
            onAdd={() => setCart((prev) => addToCart(prev, product.id))}
            onRemove={() => setCart((prev) => removeFromCart(prev, product.id))}
          />
        ))}
      </View>

      <CartSummary cart={cart} products={PRODUCTS} />
      <Button title="Empty cart" onPress={() => setCart({})} />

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
    marginBottom: 12,
  },
  card: {
    alignSelf: 'stretch',
    backgroundColor: '#f4f6fb',
    borderRadius: 12,
    padding: 12,
    gap: 10,
    marginBottom: 16,
  },
});
