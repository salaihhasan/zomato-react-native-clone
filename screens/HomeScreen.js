
import { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  ScrollView,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';

import { useFocusEffect } from '@react-navigation/native';
import { apiRequest } from '../services/api';

const categories = [
  { name: 'All', icon: '🍽️' },
  { name: 'Pizza', icon: '🍕' },
  { name: 'Burger', icon: '🍔' },
  { name: 'Biryani', icon: '🍚' },
  { name: 'Chinese', icon: '🍜' },
  { name: 'Dessert', icon: '🍰' },
];

export default function HomeScreen({ navigation }) {
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  // Fetch restaurants from backend
  const loadRestaurants = async () => {
    try {
      setError('');

      const data = await apiRequest('/restaurants');

      setRestaurants(
        data.map((restaurant) => ({
          ...restaurant,
          id: restaurant._id,
        }))
      );
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Fetch whenever HomeScreen opens
  useFocusEffect(
    useCallback(() => {
      loadRestaurants();
    }, [])
  );

  // Pull to refresh
  const handleRefresh = () => {
    setRefreshing(true);
    loadRestaurants();
  };

  // Search and category filtering
  const filteredRestaurants = restaurants.filter((restaurant) => {
    const name = restaurant.name.toLowerCase();
    const cuisine = restaurant.cuisine.toLowerCase();
    const query = search.toLowerCase().trim();

    const matchesSearch =
      name.includes(query) || cuisine.includes(query);

    const matchesCategory =
      selectedCategory === 'All' ||
      cuisine.includes(selectedCategory.toLowerCase()) ||
      name.includes(selectedCategory.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  // Restaurant card
  const renderRestaurant = ({ item }) => (
    <Pressable
      style={styles.card}
      onPress={() =>
        navigation.navigate('Menu', {
          restaurant: item,
        })
      }
    >
      <Image
        source={{ uri: item.image }}
        style={styles.restaurantImage}
      />

      <View style={styles.cardContent}>
        <View style={styles.row}>
          <Text style={styles.restaurantName}>
            {item.name}
          </Text>

          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>
              {item.rating} ★
            </Text>
          </View>
        </View>

        <Text style={styles.cuisine}>
          {item.cuisine}
        </Text>

        <View style={styles.row}>
          <Text style={styles.details}>
            🕒 {item.deliveryTime}
          </Text>

          <Text style={styles.details}>
            ₹{item.price} for one
          </Text>
        </View>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredRestaurants}
        keyExtractor={(item) => item.id}
        renderItem={renderRestaurant}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}

        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor="#E23744"
            colors={['#E23744']}
          />
        }

        ListHeaderComponent={
          <View>
            <Text style={styles.location}>
              📍 Noida, Uttar Pradesh
            </Text>

            <Text style={styles.subtitle}>
              Discover delicious food near you
            </Text>

            <TextInput
              style={styles.searchBar}
              placeholder="🔍 Search restaurants or cuisines"
              placeholderTextColor="#888"
              value={search}
              onChangeText={setSearch}
            />

            <Text style={styles.heading}>
              What's on your mind?
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categories}
            >
              {categories.map((category) => (
                <Pressable
                  key={category.name}
                  style={styles.categoryItem}
                  onPress={() =>
                    setSelectedCategory(category.name)
                  }
                >
                  <View
                    style={[
                      styles.categoryCircle,
                      selectedCategory === category.name &&
                        styles.activeCategory,
                    ]}
                  >
                    <Text style={styles.categoryIcon}>
                      {category.icon}
                    </Text>
                  </View>

                  <Text
                    style={[
                      styles.categoryName,
                      selectedCategory === category.name &&
                        styles.activeCategoryText,
                    ]}
                  >
                    {category.name}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>

            <Text style={styles.heading}>
              Restaurants for you
            </Text>

            <Text style={styles.restaurantCount}>
              {filteredRestaurants.length} restaurants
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

              <Pressable onPress={loadRestaurants}>
                <Text style={styles.retryText}>
                  Try Again
                </Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>🍽️</Text>

              <Text style={styles.emptyText}>
                No restaurants found
              </Text>
            </View>
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  listContent: {
    padding: 16,
    paddingBottom: 30,
  },

  location: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },

  subtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 5,
    marginBottom: 18,
  },

  searchBar: {
    backgroundColor: '#F7F7F7',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#222',
  },

  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 25,
    marginBottom: 15,
  },

  categories: {
    paddingBottom: 10,
    gap: 16,
  },

  categoryItem: {
    alignItems: 'center',
    width: 70,
  },

  categoryCircle: {
    width: 65,
    height: 65,
    borderRadius: 35,
    backgroundColor: '#F7F7F7',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },

  activeCategory: {
    borderColor: '#E23744',
    backgroundColor: '#FFF0F1',
  },

  categoryIcon: {
    fontSize: 30,
  },

  categoryName: {
    fontSize: 13,
    marginTop: 8,
    color: '#555',
  },

  activeCategoryText: {
    color: '#E23744',
    fontWeight: 'bold',
  },

  restaurantCount: {
    color: '#777',
    marginBottom: 15,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  restaurantImage: {
    width: '100%',
    height: 190,
    backgroundColor: '#F0F0F0',
  },

  cardContent: {
    padding: 14,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },

  restaurantName: {
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },

  ratingBadge: {
    backgroundColor: '#267E3E',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },

  ratingText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },

  cuisine: {
    fontSize: 14,
    color: '#777',
    marginTop: 6,
    marginBottom: 12,
  },

  details: {
    fontSize: 13,
    color: '#555',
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
});
