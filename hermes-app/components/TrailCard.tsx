import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Trail } from '../constants/trails';
import { Colors } from '../constants/Colors';

interface Props {
  trail: Trail;
  restaurantCount?: number;
  onPress: () => void;
}

export function TrailCard({ trail, restaurantCount, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      {/* Color bar */}
      <View style={[styles.colorBar, { backgroundColor: trail.color }]} />

      <View style={styles.body}>
        <View style={styles.row}>
          <View style={[styles.emojiCircle, { backgroundColor: trail.color + '22' }]}>
            <Text style={styles.emoji}>{trail.emoji}</Text>
          </View>
          <View style={styles.info}>
            <Text style={styles.name}>{trail.name}</Text>
            {restaurantCount !== undefined && (
              <Text style={[styles.count, { color: trail.color }]}>
                {restaurantCount} {restaurantCount === 1 ? 'restaurante' : 'restaurantes'}
              </Text>
            )}
          </View>
          <View style={[styles.arrowCircle, { backgroundColor: trail.color }]}>
            <Text style={styles.arrow}>›</Text>
          </View>
        </View>
        <Text style={styles.description} numberOfLines={2}>{trail.description}</Text>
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
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
    marginBottom: 14,
  },
  colorBar: { height: 4 },
  body: { padding: 16 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  emojiCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  emoji: { fontSize: 26 },
  info: { flex: 1 },
  name: { fontSize: 17, fontWeight: '700', color: Colors.secondary },
  count: { fontSize: 13, fontWeight: '600', marginTop: 2 },
  arrowCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrow: { fontSize: 22, color: Colors.white, fontWeight: '700', lineHeight: 26 },
  description: { fontSize: 13, color: Colors.gray[500], lineHeight: 19 },
});
