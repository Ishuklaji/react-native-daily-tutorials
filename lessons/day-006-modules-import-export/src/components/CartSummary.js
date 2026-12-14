// src/components/CartSummary.js
// Another default-exported component, this time using a `* as` namespace import.

import { StyleSheet, Text, View } from 'react-native';
import * as Cart from '../utils/cart'; // everything from cart.js, used as Cart.something

export default function CartSummary({ cart, products }) {
  const subtotal = Cart.cartSubtotal(cart, products);
  const tax = subtotal * Cart.TAX_RATE;

  return (
    <View style={styles.box}>
      <Text style={styles.line}>Items: {Cart.cartItemCount(cart)}</Text>
      <Text style={styles.line}>Subtotal: {Cart.formatPrice(subtotal)}</Text>
      <Text style={styles.line}>Tax: {Cart.formatPrice(tax)}</Text>
      <Text style={styles.total}>Total: {Cart.formatPrice(subtotal + tax)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignSelf: 'stretch',
    borderTopWidth: 1,
    borderColor: '#ddd',
    paddingTop: 12,
    marginBottom: 12,
  },
  line: {
    fontSize: 15,
    color: '#444',
  },
  total: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 4,
  },
});
