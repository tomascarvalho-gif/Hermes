import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { Restaurant } from '../types/database';

interface Props {
  restaurant: Restaurant;
  onPress: () => void;
}

export function RestaurantCard({ restaurant, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      {/* Placeholder da imagem */}
      <View style={styles.imagePlaceholder}>
        <Ionicons name="restaurant" size={32} color={Colors.gray[400]} />
      </View>

      <View style={styles.info}>
        <View style={styles.row}>
          <Text style={styles.name} numberOfLines={1}>
            {restaurant.name}
          </Text>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: restaurant.is_open ? Colors.success : Colors.gray[400] },
            ]}
          >
            <Text style={styles.statusText}>
              {restaurant.is_open ? 'Aberto' : 'Fechado'}
            </Text>
          </View>
        </View>

        <Text style={styles.description} numberOfLines={2}>
          {restaurant.description}
        </Text>

        <View style={styles.row}>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} color={Colors.gray[500]} />
            <Text style={styles.address} numberOfLines={1}>
              {restaurant.address}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  imagePlaceholder: {
    height: 140,
    backgroundColor: Colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    padding: 14,
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.secondary,
    flex: 1,
    marginRight: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.white,
  },
  description: {
    fontSize: 13,
    color: Colors.gray[600],
    lineHeight: 18,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  address: {
    fontSize: 12,
    color: Colors.gray[500],
    flex: 1,
  },
});
