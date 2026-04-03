import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { Restaurant } from '../types/database';

// Temas visuais por restaurante — na integração com Supabase virão da categoria
const RESTAURANT_THEMES: Record<string, { bg: string; emoji: string }> = {
  '11111111-1111-1111-1111-111111111111': { bg: '#FF6B35', emoji: '🍔' },
  '22222222-2222-2222-2222-222222222222': { bg: '#2D6A9F', emoji: '🍣' },
  '33333333-3333-3333-3333-333333333333': { bg: '#C0392B', emoji: '🍕' },
  '44444444-4444-4444-4444-444444444444': { bg: '#8E44AD', emoji: '🍇' },
};

const DEFAULT_THEME = { bg: Colors.gray[400], emoji: '🍽️' };

interface Props {
  restaurant: Restaurant;
  onPress: () => void;
}

export function RestaurantCard({ restaurant, onPress }: Props) {
  const theme = RESTAURANT_THEMES[restaurant.id] ?? DEFAULT_THEME;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.75}>
      {/* Banner colorido com emoji */}
      <View style={[styles.banner, { backgroundColor: theme.bg }]}>
        <Text style={styles.bannerEmoji}>{theme.emoji}</Text>
        {!restaurant.is_open && <View style={styles.closedOverlay} />}
        {!restaurant.is_open && (
          <View style={styles.closedBadge}>
            <Text style={styles.closedBadgeText}>Fechado</Text>
          </View>
        )}
      </View>

      <View style={styles.info}>
        <View style={styles.topRow}>
          <Text style={styles.name} numberOfLines={1}>
            {restaurant.name}
          </Text>
          {restaurant.is_open && (
            <View style={styles.openDot}>
              <View style={styles.openDotInner} />
              <Text style={styles.openText}>Aberto</Text>
            </View>
          )}
        </View>

        <Text style={styles.description} numberOfLines={2}>
          {restaurant.description}
        </Text>

        <View style={styles.addressRow}>
          <Ionicons name="location-outline" size={13} color={Colors.gray[400]} />
          <Text style={styles.address} numberOfLines={1}>
            {restaurant.address}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  banner: {
    height: 130,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerEmoji: {
    fontSize: 56,
  },
  closedOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  closedBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  closedBadgeText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  info: {
    padding: 14,
    gap: 5,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.secondary,
    flex: 1,
    marginRight: 8,
  },
  openDot: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  openDotInner: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.success,
  },
  openText: {
    fontSize: 12,
    color: Colors.success,
    fontWeight: '600',
  },
  description: {
    fontSize: 13,
    color: Colors.gray[600],
    lineHeight: 18,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  address: {
    fontSize: 12,
    color: Colors.gray[400],
    flex: 1,
  },
});
