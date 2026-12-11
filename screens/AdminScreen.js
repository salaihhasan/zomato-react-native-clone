
import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { apiRequest } from '../services/api';

const emptyRestaurant = {
  name: '',
  cuisine: '',
  rating: '',
  deliveryTime: '',
  price: '',
  image: '',
};

export default function AdminScreen({ session, onLogout }) {
  const [restaurants, setRestaurants] = useState([]);
  const [form, setForm] = useState(emptyRestaurant);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const [foodName, setFoodName] = useState('');
  const [foodPrice, setFoodPrice] = useState('');
  const [foodIcon, setFoodIcon] = useState('🍽️');
  const [loading, setLoading] = useState(false);

  const loadRestaurants = async () => {
    try {
      const data = await apiRequest('/restaurants');
      setRestaurants(data);
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  useEffect(() => {
    loadRestaurants();
  }, []);

  const addRestaurant = async () => {
    if (Object.values(form).some(value => !value.trim())) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    if (
      !Number.isFinite(Number(form.price)) ||
      Number(form.price) < 0 ||
      !Number.isFinite(Number(form.rating)) ||
      Number(form.rating) < 0 ||
      Number(form.rating) > 5
    ) {
      Alert.alert('Error', 'Enter valid price and rating');
      return;
    }

    setLoading(true);

    try {
      await apiRequest(
        '/restaurants',
        'POST',
        {
          ...form,
          rating: Number(form.rating),
          price: Number(form.price),
        },
        session.token
      );

      setForm(emptyRestaurant);
      await loadRestaurants();
      Alert.alert('Success', 'Restaurant added');
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const addMenuItem = async () => {
    if (
      !foodName.trim() ||
      !foodPrice.trim() ||
      !Number.isFinite(Number(foodPrice)) ||
      Number(foodPrice) < 0
    ) {
      Alert.alert('Error', 'Enter valid food name and price');
      return;
    }

    setLoading(true);

    try {
      await apiRequest(
        `/restaurants/${selectedRestaurant._id}/menu`,
        'POST',
        {
          name: foodName,
          price: Number(foodPrice),
          icon: foodIcon || '🍽️',
        },
        session.token
      );

      setFoodName('');
      setFoodPrice('');
      setFoodIcon('🍽️');

      Alert.alert('Success', 'Menu item added');
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const deleteRestaurant = (id) => {
    Alert.alert(
      'Delete Restaurant?',
      'Its menu items will also be deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            setLoading(true);

            try {
              await apiRequest(
                `/restaurants/${id}`,
                'DELETE',
                null,
                session.token
              );

              if (selectedRestaurant?._id === id) {
                setSelectedRestaurant(null);
              }

              await loadRestaurants();
            } catch (error) {
              Alert.alert('Error', error.message);
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView keyboardShouldPersistTaps="handled">

        <View style={styles.header}>
          <Text style={styles.title}>Admin Dashboard</Text>
          <Pressable onPress={onLogout}>
            <Text style={styles.redText}>Logout</Text>
          </Pressable>
        </View>

        <View style={styles.summary}>
          <Text>Welcome, {session.user.name}</Text>
          <Text style={styles.title}>
            {restaurants.length} Restaurants
          </Text>
        </View>

        <Text style={styles.heading}>Add Restaurant</Text>

        {Object.keys(emptyRestaurant).map((field) => (
          <TextInput
            key={field}
            style={styles.input}
            placeholder={field}
            value={form[field]}
            keyboardType={
              field === 'price' || field === 'rating'
                ? 'decimal-pad'
                : 'default'
            }
            onChangeText={(value) =>
              setForm((previous) => ({
                ...previous,
                [field]: value,
              }))
            }
          />
        ))}

        <Pressable
          style={styles.button}
          onPress={addRestaurant}
          disabled={loading}
        >
          <Text style={styles.buttonText}>Add Restaurant</Text>
        </Pressable>

        <Text style={styles.heading}>Manage Restaurants</Text>

        {restaurants.map((restaurant) => (
          <View key={restaurant._id} style={styles.card}>
            <Text style={styles.foodName}>
              {restaurant.name}
            </Text>

            <Text>{restaurant.cuisine}</Text>

            <View style={styles.actions}>
              <Pressable
                disabled={loading}
                onPress={() => {
                  setSelectedRestaurant(restaurant);
                  setFoodName('');
                  setFoodPrice('');
                }}
              >
                <Text style={styles.redText}>+ Add Menu Item</Text>
              </Pressable>

              <Pressable
                disabled={loading}
                onPress={() => deleteRestaurant(restaurant._id)}
              >
                <Text style={styles.redText}>Delete</Text>
              </Pressable>
            </View>
          </View>
        ))}

        {selectedRestaurant && (
          <View style={styles.menuForm}>
            <Text style={styles.heading}>
              Add Food — {selectedRestaurant.name}
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Food Name"
              value={foodName}
              onChangeText={setFoodName}
            />

            <TextInput
              style={styles.input}
              placeholder="Food Price"
              value={foodPrice}
              onChangeText={setFoodPrice}
              keyboardType="decimal-pad"
            />

            <TextInput
              style={styles.input}
              placeholder="Food Emoji"
              value={foodIcon}
              onChangeText={setFoodIcon}
            />

            <Pressable
              style={styles.button}
              onPress={addMenuItem}
              disabled={loading}
            >
              <Text style={styles.buttonText}>Add Food Item</Text>
            </Pressable>

            <Pressable
              onPress={() => setSelectedRestaurant(null)}
            >
              <Text style={styles.cancel}>Cancel</Text>
            </Pressable>
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  summary: {
    backgroundColor: '#FFF0F1',
    padding: 20,
    borderRadius: 12,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 15,
    color: '#222',
  },
  button: {
    backgroundColor: '#E23744',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },
  foodName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  redText: {
    color: '#E23744',
    fontWeight: '600',
  },
  menuForm: {
    backgroundColor: '#F8F8F8',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  cancel: {
    textAlign: 'center',
    marginTop: 15,
    color: '#777',
  },
});
