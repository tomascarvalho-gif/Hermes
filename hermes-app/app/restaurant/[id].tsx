import { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  SectionList,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { Restaurant, CategoryWithProducts, Product } from '../../types/database';
import { ProductItem } from '../../components/ProductItem';
import { CartFloatingButton } from '../../components/CartFloatingButton';
import { useCartStore } from '../../stores/cartStore';
import { supabase } from '../../lib/supabase';
import Toast from 'react-native-toast-message';

const RESTAURANT_THEMES: Record<string, { bg: string; emoji: string }> = {
  '11111111-1111-1111-1111-111111111111': { bg: '#FF6B35', emoji: '🍔' },
  '22222222-2222-2222-2222-222222222222': { bg: '#2D6A9F', emoji: '🍣' },
  '33333333-3333-3333-3333-333333333333': { bg: '#C0392B', emoji: '🍕' },
  '44444444-4444-4444-4444-444444444444': { bg: '#8E44AD', emoji: '🍇' },
};
const DEFAULT_THEME = { bg: Colors.gray[400], emoji: '🍽️' };

export default function RestaurantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const navigation = useNavigation();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const sectionListRef = useRef<SectionList>(null);

  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [menu, setMenu] = useState<CategoryWithProducts[]>([]);
  const [loading, setLoading] = useState(true);

  const addItem = useCartStore((s) => s.addItem);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const cartItems = useCartStore((s) => s.items);
  const cartRestaurantId = useCartStore((s) => s.restaurantId);

  useEffect(() => {
    if (id) fetchRestaurant();
  }, [id]);

  async function fetchRestaurant() {
    setLoading(true);

    const [{ data: restaurantData }, { data: categoriesData }] = await Promise.all([
      supabase.from('restaurants').select('*').eq('id', id).single(),
      supabase
        .from('categories')
        .select('*, products(*)')
        .eq('restaurant_id', id)
        .order('sort_order'),
    ]);

    if (restaurantData) {
      setRestaurant(restaurantData);
      navigation.setOptions({ title: restaurantData.name });
    }

    if (categoriesData) {
      const menuData: CategoryWithProducts[] = categoriesData.map((cat: any) => ({
        ...cat,
        products: (cat.products ?? []).sort((a: Product, b: Product) =>
          a.name.localeCompare(b.name)
        ),
      }));
      setMenu(menuData);
      setActiveCategory(menuData[0]?.id ?? null);
    }

    setLoading(false);
  }

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (!restaurant) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Restaurante não encontrado</Text>
      </View>
    );
  }

  const theme = RESTAURANT_THEMES[restaurant.id] ?? DEFAULT_THEME;

  const getQuantity = (productId: string) =>
    cartItems.find((i) => i.product.id === productId)?.quantity ?? 0;

  const handleAdd = (product: Product) => {
    if (!restaurant.is_open) {
      Toast.show({
        type: 'error',
        text1: 'Restaurante fechado',
        text2: 'Este restaurante não está aceitando pedidos no momento.',
      });
      return;
    }
    if (cartRestaurantId && cartRestaurantId !== restaurant.id) {
      Toast.show({
        type: 'info',
        text1: 'Carrinho limpo',
        text2: 'Você só pode pedir de um restaurante por vez.',
      });
    }
    addItem(product, restaurant.id, restaurant.name);
  };

  const handleRemove = (product: Product) => {
    const qty = getQuantity(product.id);
    if (qty <= 1) removeItem(product.id);
    else updateQuantity(product.id, qty - 1);
  };

  const scrollToCategory = (categoryId: string, index: number) => {
    setActiveCategory(categoryId);
    sectionListRef.current?.scrollToLocation({
      sectionIndex: index,
      itemIndex: 0,
      animated: true,
    });
  };

  const sections = menu.map((category) => ({
    id: category.id,
    title: category.name,
    data: category.products,
  }));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={[styles.imagePlaceholder, { backgroundColor: theme.bg }]}>
          <Text style={styles.bannerEmoji}>{theme.emoji}</Text>
          {!restaurant.is_open && <View style={styles.closedOverlay} />}
        </View>
        <View style={styles.headerInfo}>
          <View style={styles.headerRow}>
            <Text style={styles.restaurantName}>{restaurant.name}</Text>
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
          <Text style={styles.description}>{restaurant.description}</Text>
          <View style={styles.addressRow}>
            <Ionicons name="location-outline" size={14} color={Colors.gray[500]} />
            <Text style={styles.address}>{restaurant.address}</Text>
          </View>
        </View>
      </View>

      {/* Tabs de categorias */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryTabs}
        contentContainerStyle={styles.categoryTabsContent}
      >
        {menu.map((category, index) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryTab,
              activeCategory === category.id && styles.categoryTabActive,
            ]}
            onPress={() => scrollToCategory(category.id, index)}
          >
            <Text
              style={[
                styles.categoryTabText,
                activeCategory === category.id && styles.categoryTabTextActive,
              ]}
            >
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <SectionList
        ref={sectionListRef}
        sections={sections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <ProductItem
            product={item}
            quantity={getQuantity(item.id)}
            onAdd={() => handleAdd(item)}
            onRemove={() => handleRemove(item)}
          />
        )}
        stickySectionHeadersEnabled
        contentContainerStyle={{ paddingBottom: 100 }}
        onViewableItemsChanged={({ viewableItems }) => {
          const firstSection = viewableItems[0]?.section;
          if (firstSection?.id) setActiveCategory(firstSection.id);
        }}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
      />

      <CartFloatingButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: { fontSize: 16, color: Colors.gray[600] },
  header: { backgroundColor: Colors.white, padding: 16 },
  imagePlaceholder: {
    height: 160,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
    overflow: 'hidden',
  },
  bannerEmoji: { fontSize: 64 },
  closedOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  headerInfo: { gap: 6 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  restaurantName: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.secondary,
    flex: 1,
    marginRight: 8,
  },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  statusText: { fontSize: 12, fontWeight: '600', color: Colors.white },
  description: { fontSize: 14, color: Colors.gray[600], lineHeight: 20 },
  addressRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  address: { fontSize: 13, color: Colors.gray[500] },
  categoryTabs: {
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[200],
    maxHeight: 48,
  },
  categoryTabsContent: {
    paddingHorizontal: 12,
    gap: 4,
    alignItems: 'center',
  },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  categoryTabActive: { borderBottomColor: Colors.primary },
  categoryTabText: { fontSize: 14, fontWeight: '500', color: Colors.gray[500] },
  categoryTabTextActive: { color: Colors.primary, fontWeight: '600' },
  sectionHeader: {
    backgroundColor: Colors.gray[100],
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: Colors.secondary },
});
