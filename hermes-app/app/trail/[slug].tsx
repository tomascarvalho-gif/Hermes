import { useEffect, useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  ActivityIndicator, TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, router, useNavigation } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { TRAILS, RANDOM_TRAIL_SLUG } from '../../constants/trails';
import { supabase } from '../../lib/supabase';
import { Restaurant } from '../../types/database';

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function TrailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const navigation = useNavigation();
  const isRandom = slug === RANDOM_TRAIL_SLUG;
  const trail = TRAILS.find((t) => t.slug === slug);

  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (trail) navigation.setOptions({ title: trail.name });
  }, [trail]);

  const loadRestaurants = useCallback(async () => {
    setLoading(true);
    if (isRandom) {
      const { data } = await supabase.from('restaurants').select('*');
      if (data) setRestaurants(shuffle(data as Restaurant[]));
    } else {
      if (!trail) return;
      const { data } = await supabase
        .from('restaurants')
        .select('*')
        .in('cuisine_type', trail.cuisines);
      if (data) setRestaurants(data as Restaurant[]);
    }
    setLoading(false);
  }, [slug]);

  useEffect(() => { loadRestaurants(); }, [loadRestaurants]);

  if (!trail) {
    return (
      <View style={styles.center}>
        <Text style={styles.empty}>Trilha não encontrada.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Hero */}
      <View style={[styles.hero, { backgroundColor: trail.color }]}>
        <Text style={styles.heroEmoji}>{trail.emoji}</Text>
        <Text style={styles.heroTitle}>{trail.name}</Text>
        <Text style={styles.heroDesc}>{trail.description}</Text>
        {isRandom && (
          <TouchableOpacity style={styles.reshuffleBtn} onPress={loadRestaurants}>
            <Ionicons name="shuffle" size={16} color={trail.color} />
            <Text style={[styles.reshuffleText, { color: trail.color }]}>Embaralhar</Text>
          </TouchableOpacity>
        )}
      </View>

      {loading ? (
        <ActivityIndicator color={Colors.primary} style={{ marginTop: 32 }} />
      ) : restaurants.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.empty}>Nenhum restaurante encontrado nesta trilha ainda.</Text>
        </View>
      ) : (
        <FlatList
          data={restaurants}
          keyExtractor={(r) => r.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push(`/restaurant/${item.id}`)}
              activeOpacity={0.85}
            >
              <View style={[styles.cardAccent, { backgroundColor: trail.color }]} />
              <View style={styles.cardBody}>
                <Text style={styles.cardName}>{item.name}</Text>
                <Text style={styles.cardDesc} numberOfLines={2}>
                  {item.description}
                </Text>
                <View style={styles.cardMeta}>
                  {item.is_open ? (
                    <View style={styles.openBadge}>
                      <Text style={styles.openText}>Aberto</Text>
                    </View>
                  ) : (
                    <View style={styles.closedBadge}>
                      <Text style={styles.closedText}>Fechado</Text>
                    </View>
                  )}
                  {item.delivery_time_min != null && (
                    <Text style={styles.metaText}>
                      {item.delivery_time_min}–{item.delivery_time_max} min
                    </Text>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  empty: { fontSize: 15, color: Colors.gray[500], textAlign: 'center' },
  hero: {
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 28,
    alignItems: 'center',
  },
  heroEmoji: { fontSize: 52, marginBottom: 10 },
  heroTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.white,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  heroDesc: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 6,
    textAlign: 'center',
    lineHeight: 20,
  },
  reshuffleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 14,
    backgroundColor: Colors.white,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 7,
  },
  reshuffleText: { fontSize: 14, fontWeight: '700' },
  list: { padding: 16 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 2,
    flexDirection: 'row',
  },
  cardAccent: { width: 4 },
  cardBody: { flex: 1, padding: 14 },
  cardName: { fontSize: 16, fontWeight: '700', color: Colors.secondary },
  cardDesc: { fontSize: 13, color: Colors.gray[500], marginTop: 4, lineHeight: 18 },
  cardMeta: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 },
  openBadge: {
    backgroundColor: '#EDFAF1',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  openText: { fontSize: 12, fontWeight: '600', color: '#27AE60' },
  closedBadge: {
    backgroundColor: '#FFF0F0',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  closedText: { fontSize: 12, fontWeight: '600', color: Colors.error },
  metaText: { fontSize: 13, color: Colors.gray[500] },
});
