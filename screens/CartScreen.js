
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

export default function CartScreen({
  cart,
  addToCart,
  removeFromCart,
  clearCart,
  navigation,
}) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = () => {
    Alert.alert(
      'Order placed!',
      'Your demo order has been placed successfully.',
      [
        {
          text: 'OK',
          onPress: () => {
            clearCart();
            navigation.popToTop();
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>

      <Text style={styles.heading}>Your Cart 🛒</Text>

      <ScrollView>
        {cart.length === 0 && (
          <Text style={styles.empty}>
            Your cart is empty
          </Text>
        )}

        {cart.map((item) => (
          <View key={item.id} style={styles.item}>

            <View style={styles.details}>
              <Text style={styles.name}>
                {item.icon} {item.name}
              </Text>

              <Text style={styles.price}>
                ₹{item.price * item.quantity}
              </Text>
            </View>

            <View style={styles.quantityBox}>

              <Pressable
                style={styles.quantityButton}
                onPress={() => removeFromCart(item.id)}
              >
                <Text style={styles.quantityText}>−</Text>
              </Pressable>

              <Text style={styles.quantity}>
                {item.quantity}
              </Text>

              <Pressable
                style={styles.quantityButton}
                onPress={() => addToCart(item)}
              >
                <Text style={styles.quantityText}>+</Text>
              </Pressable>

            </View>

          </View>
        ))}
      </ScrollView>

      {cart.length > 0 && (
        <View style={styles.summary}>

          <View style={styles.totalRow}>
            <Text style={styles.total}>Total Amount</Text>
            <Text style={styles.total}>₹{total}</Text>
          </View>

          <Pressable
            style={styles.orderButton}
            onPress={placeOrder}
          >
            <Text style={styles.orderText}>
              Place Order
            </Text>
          </Pressable>

        </View>
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },

  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  details: {
    flex: 1,
    marginRight: 8,
  },

  name: {
    fontSize: 16,
    fontWeight: '600',
  },

  price: {
    marginTop: 8,
    fontSize: 15,
  },

  quantityBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E23744',
    borderRadius: 8,
    backgroundColor: '#FFF0F1',
  },

  quantityButton: {
    padding: 10,
  },

  quantityText: {
    fontSize: 18,
    color: '#E23744',
    fontWeight: 'bold',
  },

  quantity: {
    fontSize: 16,
    fontWeight: 'bold',
    paddingHorizontal: 5,
  },

  summary: {
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    paddingTop: 15,
  },

  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  total: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  orderButton: {
    backgroundColor: '#E23744',
    padding: 16,
    borderRadius: 12,
  },

  orderText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 17,
  },

  empty: {
    textAlign: 'center',
    color: '#777',
    marginTop: 50,
    fontSize: 18,
  },
});
