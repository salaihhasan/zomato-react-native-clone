
import { useState, useEffect } from 'react';
import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  Alert,
} from 'react-native';

import * as SecureStore from 'expo-secure-store';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AuthScreen from './screens/AuthScreen';
import AdminScreen from './screens/AdminScreen';
import HomeScreen from './screens/HomeScreen';
import MenuScreen from './screens/MenuScreen';
import CartScreen from './screens/CartScreen';

import { apiRequest } from './services/api';

const Stack = createNativeStackNavigator();

export default function App() {
  const [session, setSession] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const token = await SecureStore.getItemAsync('token');

        if (token) {
          const user = await apiRequest(
            '/auth/me',
            'GET',
            null,
            token
          );

          setSession({ token, user });
        }
      } catch (error) {
        await SecureStore.deleteItemAsync('token').catch(() => {});
      } finally {
        setInitializing(false);
      }
    };

    restoreSession();
  }, []);

  const handleLogin = async (data) => {
    await SecureStore.setItemAsync('token', data.token);

    setSession({
      token: data.token,
      user: data.user,
    });
  };

  const handleLogout = async () => {
    try {
      await SecureStore.deleteItemAsync('token');
      setSession(null);
      setCart([]);
    } catch (error) {
      Alert.alert('Error', 'Could not log out. Please retry.');
    }
  };

  const addToCart = (food) => {
    setCart((previous) => {
      const existing = previous.find(
        (item) => item.id === food.id
      );

      if (existing) {
        return previous.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...food, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <SafeAreaProvider>

      {initializing ? (
        <View style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <ActivityIndicator size="large" color="#E23744" />
        </View>

      ) : !session ? (
        <AuthScreen onLogin={handleLogin} />

      ) : session.user.role === 'admin' ? (
        <AdminScreen
          session={session}
          onLogout={handleLogout}
        />

      ) : (
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerTintColor: '#E23744',
              headerTitleStyle: {
                fontWeight: 'bold',
              },
              contentStyle: {
                backgroundColor: '#fff',
              },
            }}
          >

            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={({ navigation }) => ({
                title: 'zomato',
                headerLeft: () => (
                  <Pressable onPress={handleLogout}>
                    <Text style={{ color: '#E23744' }}>
                      Logout
                    </Text>
                  </Pressable>
                ),
                headerRight: () => (
                  <Pressable
                    onPress={() => navigation.navigate('Cart')}
                  >
                    <Text style={{ color: '#E23744' }}>
                      🛒 ({totalItems})
                    </Text>
                  </Pressable>
                ),
              })}
            />

            <Stack.Screen
              name="Menu"
              options={{ title: 'Restaurant Menu' }}
            >
              {(props) => (
                <MenuScreen
                  {...props}
                  cart={cart}
                  addToCart={addToCart}
                />
              )}
            </Stack.Screen>

            <Stack.Screen
              name="Cart"
              options={{ title: 'Order Summary' }}
            >
              {(props) => (
                <CartScreen
                  {...props}
                  cart={cart}
                  addToCart={addToCart}
                  removeFromCart={removeFromCart}
                  clearCart={() => setCart([])}
                />
              )}
            </Stack.Screen>

          </Stack.Navigator>
        </NavigationContainer>
      )}

    </SafeAreaProvider>
  );
}
