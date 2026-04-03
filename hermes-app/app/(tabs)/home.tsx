import { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { Restaurant } from '../../types/database';
import { RestaurantCard } from '../../components/RestaurantCard';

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

const FILTER_OPTIONS = ['Todos', 'Abertos', 'Lanches', 'Japonês', 'Pizza'];

export default function HomeScreen() {
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('Todos');

  useEffect(() => {
    (async () => {
      await Location.requestForegroundPermissionsAsync();
      setLoading(false);
    })();
  }, []);

  const filtered = MOCK_RESTAURANTS.filter((r) => {
    const matchesSearch =
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      activeFilter === 'Todos' ||
      (activeFilter === 'Abertos' && r.is_open) ||
      (activeFilter === 'Lanches' && r.id === '1') ||
      (activeFilter === 'Japonês' && r.id === '2') ||
      (activeFilter === 'Pizza' && r.id === '3');
    return matchesSearch && matchesFilter;
  });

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
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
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
              size={20}
              color={Colors.primary}
            />
          </TouchableOpacity>
        </View>

        {/* Barra de busca */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color={Colors.gray[400]} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar restaurante..."
            placeholderTextColor={Colors.gray[400]}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={18} color={Colors.gray[400]} />
            </TouchableOpacity>
          )}
        </View>

        {/* Filtros */}
        <FlatList
          data={FILTER_OPTIONS}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersContent}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.filterChip,
                activeFilter === item && styles.filterChipActive,
              ]}
              onPress={() => setActiveFilter(item)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  activeFilter === item && styles.filterChipTextActive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {viewMode === 'list' ? (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <RestaurantCard
              restaurant={item}
              onPress={() => router.push(`/restaurant/${item.id}`)}
            />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>🔍</Text>
              <Text style={styles.emptyTitle}>Nenhum resultado</Text>
              <Text style={styles.emptySubtitle}>
                Tente outro nome ou filtro
              </Text>
            </View>
          }
        />
      ) : (
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapEmoji}>🗺️</Text>
          <Text style={styles.mapText}>Mapa em breve</Text>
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
    backgroundColor: Colors.white,
    paddingBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.secondary,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.gray[500],
    marginTop: 2,
  },
  toggleButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFF0EA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.gray[100],
    marginHorizontal: 16,
    marginBottom: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.secondary,
  },
  filtersContent: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: Colors.gray[100],
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.gray[600],
  },
  filterChipTextActive: {
    color: Colors.white,
    fontWeight: '600',
  },
  list: {
    padding: 16,
    gap: 14,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
    gap: 6,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 4,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.secondary,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.gray[500],
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  mapEmoji: {
    fontSize: 64,
  },
  mapText: {
    fontSize: 15,
    color: Colors.gray[500],
  },
});
