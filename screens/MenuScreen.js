
import { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { apiRequest } from '../services/api';

export default function MenuScreen({
  route,
  navigation,
  cart = [],
  addToCart,
}) {
  const { restaurant } = route.params;

  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const restaurantId = restaurant._id || restaurant.id;

  // Fetch menu items from backend
  const loadMenu = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await apiRequest(
        `/restaurants/${restaurantId}/menu`
      );

      setMenuItems(
        data.map((item) => ({
          ...item,
          id: item._id,
        }))
      );
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch menu when restaurant changes
  useEffect(() => {
    loadMenu();
  }, [restaurantId]);

  // Calculate total cart quantity
  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // Calculate total cart price
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Render individual food item
  const renderMenuItem = ({ item }) => {
    const cartItem = cart.find(
      (food) => food.id === item.id
    );

    const quantity = cartItem?.quantity || 0;

    return (
      <View style={styles.menuCard}>
        <View style={styles.foodDetails}>
          <Text style={styles.foodName}>
            {item.name}
          </Text>

          <Text style={styles.foodPrice}>
            ₹{item.price}
          </Text>

          {quantity > 0 && (
            <Text style={styles.quantityText}>
              {quantity} in cart
            </Text>
          )}
        </View>

        <View style={styles.foodRight}>
          <View style={styles.foodIconContainer}>
            <Text style={styles.foodIcon}>
              {item.icon || '🍽️'}
            </Text>
          </View>

          <Pressable
            style={styles.addButton}
            onPress={() => addToCart(item)}
          >
            <Text style={styles.addButtonText}>
              {quantity > 0 ? 'ADD MORE +' : 'ADD +'}
            </Text>
          </Pressable>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView
      style={styles.container}
      edges={['bottom']}
    >
      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={renderMenuItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}

        ListHeaderComponent={
          <View>
            <Image
              source={{ uri: restaurant.image }}
              style={styles.restaurantImage}
            />

            <View style={styles.restaurantInfo}>
              <View style={styles.row}>
                <Text style={styles.restaurantName}>
                  {restaurant.name}
                </Text>

                <View style={styles.ratingBadge}>
                  <Text style={styles.ratingText}>
                    {restaurant.rating} ★
                  </Text>
                </View>
              </View>

              <Text style={styles.cuisine}>
                {restaurant.cuisine}
              </Text>

              <View style={styles.row}>
                <Text style={styles.deliveryTime}>
                  🕒 {restaurant.deliveryTime}
                </Text>

                <Text style={styles.deliveryTime}>
                  ₹{restaurant.price} for one
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.menuHeading}>
              Recommended for you
            </Text>

            <Text style={styles.menuCount}>
              {menuItems.length} items available
            </Text>
          </View>
        }

        ListEmptyComponent={
          loading ? (
            <ActivityIndicator
              size="large"
              color="#E23744"
              style={{ marginTop: 30 }}
            />
          ) : error ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                {error}
              </Text>

              <Pressable onPress={loadMenu}>
                <Text style={styles.retryText}>
                  Try Again
                </Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>🍽️</Text>

              <Text style={styles.emptyText}>
                No food items available yet
              </Text>
            </View>
          )
        }
      />

      {totalItems > 0 && (
        <View style={styles.cartContainer}>
          <Pressable
            style={styles.cartBar}
            onPress={() => navigation.navigate('Cart')}
          >
            <View>
              <Text style={styles.cartText}>
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </Text>

              <Text style={styles.cartPrice}>
                ₹{totalPrice.toFixed(2)}
              </Text>
            </View>

            <Text style={styles.viewCart}>
              View Cart 🛒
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
  },

  listContent: {
    paddingBottom: 20,
  },

  restaurantImage: {
    width: '100%',
    height: 220,
    backgroundColor: '#F0F0F0',
  },

  restaurantInfo: {
    padding: 18,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },

  restaurantName: {
    flex: 1,
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222',
  },

  ratingBadge: {
    backgroundColor: '#267E3E',
    borderRadius: 7,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  ratingText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },

  cuisine: {
    fontSize: 15,
    color: '#777',
    marginTop: 8,
    marginBottom: 15,
  },

  deliveryTime: {
    color: '#555',
    fontSize: 14,
  },

  divider: {
    height: 8,
    backgroundColor: '#F5F5F5',
  },

  menuHeading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
    marginHorizontal: 18,
    marginTop: 22,
  },

  menuCount: {
    fontSize: 14,
    color: '#888',
    marginHorizontal: 18,
    marginTop: 5,
    marginBottom: 15,
  },

  menuCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    marginHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#EAEAEA',
    gap: 15,
  },

  foodDetails: {
    flex: 1,
  },

  foodName: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 8,
  },

  foodPrice: {
    fontSize: 17,
    color: '#333',
    fontWeight: '500',
  },

  quantityText: {
    fontSize: 13,
    color: '#267E3E',
    marginTop: 8,
  },

  foodRight: {
    alignItems: 'center',
  },

  foodIconContainer: {
    width: 100,
    height: 85,
    backgroundColor: '#FFF5F5',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  foodIcon: {
    fontSize: 45,
  },

  addButton: {
    backgroundColor: '#FFF0F1',
    borderWidth: 1,
    borderColor: '#E23744',
    borderRadius: 8,
    paddingVertical: 9,
    paddingHorizontal: 12,
    marginTop: 8,
    minWidth: 100,
    alignItems: 'center',
  },

  addButtonText: {
    color: '#E23744',
    fontWeight: 'bold',
    fontSize: 13,
  },

  emptyContainer: {
    alignItems: 'center',
    padding: 30,
  },

  emptyIcon: {
    fontSize: 45,
    marginBottom: 15,
  },

  emptyText: {
    color: '#777',
    fontSize: 16,
    textAlign: 'center',
  },

  retryText: {
    color: '#E23744',
    fontWeight: 'bold',
    marginTop: 15,
  },

  cartContainer: {
    padding: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },

  cartBar: {
    backgroundColor: '#E23744',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  cartText: {
    color: '#fff',
    fontSize: 14,
  },

  cartPrice: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 3,
  },

  viewCart: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
