import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { TRAILS, RANDOM_TRAIL_SLUG } from '../../constants/trails';
import { TrailCard } from '../../components/TrailCard';
import { supabase } from '../../lib/supabase';

export default function TrailsScreen() {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCounts() {
      const { data } = await supabase
        .from('restaurants')
        .select('cuisine_type');

      if (data) {
        const map: Record<string, number> = {};
        for (const trail of TRAILS) {
          map[trail.slug] = trail.slug === RANDOM_TRAIL_SLUG
            ? data.length
            : data.filter((r) => trail.cuisines.includes(r.cuisine_type)).length;
        }
        setCounts(map);
      }
      setLoading(false);
    }
    fetchCounts();
  }, []);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Trilhas Gastronômicas</Text>
        <Text style={styles.subtitle}>
          Explore a cidade por culinária e descubra restaurantes do mesmo estilo.
        </Text>
      </View>

      {loading ? (
        <ActivityIndicator color={Colors.primary} style={{ marginTop: 32 }} />
      ) : (
        <View style={styles.list}>
          {TRAILS.map((trail) => (
            <TrailCard
              key={trail.slug}
              trail={trail}
              restaurantCount={counts[trail.slug]}
              onPress={() => router.push(`/trail/${trail.slug}`)}
            />
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { paddingBottom: 32 },
  header: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.secondary,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.gray[500],
    marginTop: 6,
    lineHeight: 20,
  },
  list: { paddingHorizontal: 16 },
});
