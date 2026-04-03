import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import MapView, { Marker, Callout, PROVIDER_DEFAULT, Region } from 'react-native-maps';
import { Colors } from '../constants/Colors';
import { Restaurant } from '../types/database';

interface Props {
  restaurants: Restaurant[];
  userLatitude?: number;
  userLongitude?: number;
  onRestaurantPress: (restaurant: Restaurant) => void;
}

const RESTAURANT_EMOJIS: Record<string, string> = {
  '11111111-1111-1111-1111-111111111111': '🍔',
  '22222222-2222-2222-2222-222222222222': '🍣',
  '33333333-3333-3333-3333-333333333333': '🍕',
  '44444444-4444-4444-4444-444444444444': '🍇',
};

export default function MapNative({
  restaurants,
  userLatitude,
  userLongitude,
  onRestaurantPress,
}: Props) {
  const centerLat = userLatitude ?? restaurants[0]?.latitude ?? -23.5505;
  const centerLng = userLongitude ?? restaurants[0]?.longitude ?? -46.6333;

  const initialRegion: Region = {
    latitude: centerLat,
    longitude: centerLng,
    latitudeDelta: 0.02,
    longitudeDelta: 0.02,
  };

  return (
    <MapView
      style={StyleSheet.absoluteFillObject}
      provider={PROVIDER_DEFAULT}
      initialRegion={initialRegion}
      showsUserLocation
      showsMyLocationButton
    >
      {restaurants.map((restaurant) => (
        <Marker
          key={restaurant.id}
          coordinate={{
            latitude: restaurant.latitude,
            longitude: restaurant.longitude,
          }}
        >
          {/* Pin customizado */}
          <View
            style={[
              styles.pin,
              { borderColor: restaurant.is_open ? Colors.primary : Colors.gray[400] },
            ]}
          >
            <Text style={styles.pinEmoji}>
              {RESTAURANT_EMOJIS[restaurant.id] ?? '🍽️'}
            </Text>
          </View>

          {/* Callout ao tocar no marker */}
          <Callout onPress={() => onRestaurantPress(restaurant)}>
            <View style={styles.callout}>
              <Text style={styles.calloutName}>{restaurant.name}</Text>
              <Text style={styles.calloutDesc} numberOfLines={2}>
                {restaurant.description}
              </Text>
              <View style={styles.calloutFooter}>
                <View
                  style={[
                    styles.calloutStatus,
                    {
                      backgroundColor: restaurant.is_open
                        ? Colors.success
                        : Colors.gray[400],
                    },
                  ]}
                >
                  <Text style={styles.calloutStatusText}>
                    {restaurant.is_open ? 'Aberto' : 'Fechado'}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.calloutButton}
                  onPress={() => onRestaurantPress(restaurant)}
                >
                  <Text style={styles.calloutButtonText}>Ver cardápio →</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Callout>
        </Marker>
      ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  pin: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: Colors.white,
    borderWidth: 2.5,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  pinEmoji: {
    fontSize: 22,
  },
  callout: {
    width: 200,
    padding: 10,
    gap: 4,
  },
  calloutName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.secondary,
  },
  calloutDesc: {
    fontSize: 12,
    color: Colors.gray[600],
    lineHeight: 16,
  },
  calloutFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  calloutStatus: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  calloutStatusText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.white,
  },
  calloutButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  calloutButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
});
