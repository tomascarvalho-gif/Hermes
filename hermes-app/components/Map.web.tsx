import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { Restaurant } from '../types/database';

interface Props {
  restaurants: Restaurant[];
  userLatitude?: number;
  userLongitude?: number;
  onRestaurantPress: (restaurant: Restaurant) => void;
}

export default function MapWeb({ restaurants }: Props) {
  return (
    <View style={styles.container}>
      <Ionicons name="map" size={56} color={Colors.gray[300]} />
      <Text style={styles.title}>Mapa disponível no app</Text>
      <Text style={styles.subtitle}>
        Abra o app no seu celular para ver os {restaurants.length} restaurantes
        próximos no mapa interativo.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.gray[100],
    gap: 10,
    paddingHorizontal: 32,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.secondary,
    marginTop: 4,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.gray[500],
    textAlign: 'center',
    lineHeight: 20,
  },
});
