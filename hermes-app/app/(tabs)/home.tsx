import { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { Restaurant } from '../../types/database';
import { RestaurantCard } from '../../components/RestaurantCard';

// Dados mock para o MVP — serão substituídos pelo Supabase
const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: 'Burger House',
    description: 'Os melhores hambúrgueres artesanais da cidade',
    image_url: null,
    latitude: -23.5505,
    longitude: -46.6333,
    address: 'Rua Augusta, 1200 - São Paulo',
    phone: '(11) 99999-0001',
    opening_hours: null,
    is_open: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Sushi Zen',
    description: 'Culinária japonesa com ingredientes frescos',
    image_url: null,
    latitude: -23.5515,
    longitude: -46.6343,
    address: 'Rua Oscar Freire, 300 - São Paulo',
    phone: '(11) 99999-0002',
    opening_hours: null,
    is_open: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Pizza Napoli',
    description: 'Pizzas no forno a lenha, estilo napolitano',
    image_url: null,
    latitude: -23.5525,
    longitude: -46.6323,
    address: 'Alameda Santos, 800 - São Paulo',
    phone: '(11) 99999-0003',
    opening_hours: null,
    is_open: false,
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Açaí da Praça',
    description: 'Açaí, sucos naturais e lanches saudáveis',
    image_url: null,
    latitude: -23.5535,
    longitude: -46.6353,
    address: 'Rua Haddock Lobo, 500 - São Paulo',
    phone: '(11) 99999-0004',
    opening_hours: null,
    is_open: true,
    created_at: new Date().toISOString(),
  },
];

export default function HomeScreen() {
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        setLocation(loc);
      }
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Buscando restaurantes...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header com toggle mapa/lista */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Olá! 👋</Text>
          <Text style={styles.subtitle}>O que vai pedir hoje?</Text>
        </View>
        <TouchableOpacity
          style={styles.toggleButton}
          onPress={() => setViewMode(viewMode === 'list' ? 'map' : 'list')}
        >
          <Ionicons
            name={viewMode === 'list' ? 'map' : 'list'}
            size={22}
            color={Colors.primary}
          />
        </TouchableOpacity>
      </View>

      {viewMode === 'list' ? (
        <FlatList
          data={MOCK_RESTAURANTS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <RestaurantCard
              restaurant={item}
              onPress={() => router.push(`/restaurant/${item.id}`)}
            />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.mapPlaceholder}>
          <Ionicons name="map" size={64} color={Colors.gray[400]} />
          <Text style={styles.mapText}>
            Mapa será implementado no próximo passo
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: Colors.gray[600],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: Colors.white,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.secondary,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.gray[600],
    marginTop: 2,
  },
  toggleButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: {
    padding: 16,
    gap: 12,
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  mapText: {
    fontSize: 15,
    color: Colors.gray[500],
  },
});
