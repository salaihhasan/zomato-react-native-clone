
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';

export default function RestaurantCard({
  restaurant,
  onPress,
}) {
  return (
    <Pressable style={styles.card} onPress={onPress}>

      <Image
        source={{ uri: restaurant.image }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.details}>

        <View style={styles.row}>
          <Text style={styles.name}>
            {restaurant.name}
          </Text>

          <View style={styles.rating}>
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

          <Text style={styles.price}>
            ₹{restaurant.price} for one
          </Text>
        </View>

      </View>

    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    overflow: 'hidden',
    marginBottom: 18,
  },

  image: {
    width: '100%',
    height: 180,
    backgroundColor: '#eee',
  },

  details: {
    padding: 12,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 8,
  },

  rating: {
    backgroundColor: '#267E3E',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },

  ratingText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },

  cuisine: {
    color: '#777',
    fontSize: 14,
    marginVertical: 8,
  },

  deliveryTime: {
    fontSize: 13,
    color: '#333',
  },

  price: {
    fontSize: 13,
    color: '#777',
  },
});
