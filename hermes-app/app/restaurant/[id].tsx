import { useState, useRef } from 'react';
import {
  View,
  Text,
  SectionList,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { Restaurant, CategoryWithProducts, Product } from '../../types/database';

const RESTAURANT_THEMES: Record<string, { bg: string; emoji: string }> = {
  '1': { bg: '#FF6B35', emoji: '🍔' },
  '2': { bg: '#2D6A9F', emoji: '🍣' },
  '3': { bg: '#C0392B', emoji: '🍕' },
  '4': { bg: '#8E44AD', emoji: '🍇' },
};
const DEFAULT_THEME = { bg: Colors.gray[400], emoji: '🍽️' };
import { ProductItem } from '../../components/ProductItem';
import { CartFloatingButton } from '../../components/CartFloatingButton';
import { useCartStore } from '../../stores/cartStore';
import Toast from 'react-native-toast-message';
import { useEffect } from 'react';

// ==========================================
// Dados mock — serão substituídos pelo Supabase
// ==========================================
const MOCK_DATA: Record<string, { restaurant: Restaurant; menu: CategoryWithProducts[] }> = {
  '1': {
    restaurant: {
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
    menu: [
      {
        id: 'cat1',
        restaurant_id: '1',
        name: 'Hambúrgueres',
        sort_order: 1,
        products: [
          { id: 'p1', category_id: 'cat1', restaurant_id: '1', name: 'Classic Burger', description: 'Pão brioche, blend 180g, queijo cheddar, alface e tomate', price: 28.90, image_url: null, is_available: true },
          { id: 'p2', category_id: 'cat1', restaurant_id: '1', name: 'Smash Burger', description: 'Pão australiano, 2x smash 90g, queijo, cebola caramelizada', price: 32.90, image_url: null, is_available: true },
          { id: 'p3', category_id: 'cat1', restaurant_id: '1', name: 'Chicken Burger', description: 'Frango empanado crocante, maionese especial, coleslaw', price: 26.90, image_url: null, is_available: true },
        ],
      },
      {
        id: 'cat2',
        restaurant_id: '1',
        name: 'Acompanhamentos',
        sort_order: 2,
        products: [
          { id: 'p4', category_id: 'cat2', restaurant_id: '1', name: 'Batata Frita', description: 'Porção de batata frita crocante', price: 14.90, image_url: null, is_available: true },
          { id: 'p5', category_id: 'cat2', restaurant_id: '1', name: 'Onion Rings', description: 'Anéis de cebola empanados', price: 16.90, image_url: null, is_available: true },
        ],
      },
      {
        id: 'cat3',
        restaurant_id: '1',
        name: 'Bebidas',
        sort_order: 3,
        products: [
          { id: 'p6', category_id: 'cat3', restaurant_id: '1', name: 'Refrigerante 350ml', description: 'Coca-Cola, Guaraná ou Sprite', price: 7.90, image_url: null, is_available: true },
          { id: 'p7', category_id: 'cat3', restaurant_id: '1', name: 'Suco Natural', description: 'Laranja, limão ou abacaxi', price: 10.90, image_url: null, is_available: false },
        ],
      },
    ],
  },
  '2': {
    restaurant: {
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
    menu: [
      {
        id: 'cat4',
        restaurant_id: '2',
        name: 'Combinados',
        sort_order: 1,
        products: [
          { id: 'p8', category_id: 'cat4', restaurant_id: '2', name: 'Combo 15 peças', description: 'Mix de sushi, sashimi e hot roll', price: 49.90, image_url: null, is_available: true },
          { id: 'p9', category_id: 'cat4', restaurant_id: '2', name: 'Combo 30 peças', description: 'Seleção premium com salmão, atum e camarão', price: 89.90, image_url: null, is_available: true },
        ],
      },
      {
        id: 'cat5',
        restaurant_id: '2',
        name: 'Temakis',
        sort_order: 2,
        products: [
          { id: 'p10', category_id: 'cat5', restaurant_id: '2', name: 'Temaki Salmão', description: 'Salmão fresco, cream cheese e cebolinha', price: 24.90, image_url: null, is_available: true },
          { id: 'p11', category_id: 'cat5', restaurant_id: '2', name: 'Temaki Camarão', description: 'Camarão empanado, abacate e molho especial', price: 27.90, image_url: null, is_available: true },
        ],
      },
      {
        id: 'cat6',
        restaurant_id: '2',
        name: 'Bebidas',
        sort_order: 3,
        products: [
          { id: 'p12', category_id: 'cat6', restaurant_id: '2', name: 'Chá Gelado', description: 'Chá verde ou chá de lichia', price: 9.90, image_url: null, is_available: true },
        ],
      },
    ],
  },
  '3': {
    restaurant: {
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
    menu: [
      {
        id: 'cat7',
        restaurant_id: '3',
        name: 'Pizzas Tradicionais',
        sort_order: 1,
        products: [
          { id: 'p13', category_id: 'cat7', restaurant_id: '3', name: 'Margherita', description: 'Molho de tomate, mussarela de búfala, manjericão', price: 44.90, image_url: null, is_available: true },
          { id: 'p14', category_id: 'cat7', restaurant_id: '3', name: 'Pepperoni', description: 'Molho, mussarela, pepperoni artesanal', price: 48.90, image_url: null, is_available: true },
        ],
      },
      {
        id: 'cat8',
        restaurant_id: '3',
        name: 'Pizzas Especiais',
        sort_order: 2,
        products: [
          { id: 'p15', category_id: 'cat8', restaurant_id: '3', name: 'Tartufo', description: 'Creme de trufa, cogumelos, parmesão', price: 59.90, image_url: null, is_available: true },
        ],
      },
    ],
  },
  '4': {
    restaurant: {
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
    menu: [
      {
        id: 'cat9',
        restaurant_id: '4',
        name: 'Açaí',
        sort_order: 1,
        products: [
          { id: 'p16', category_id: 'cat9', restaurant_id: '4', name: 'Açaí 300ml', description: 'Açaí batido com banana, granola e leite condensado', price: 16.90, image_url: null, is_available: true },
          { id: 'p17', category_id: 'cat9', restaurant_id: '4', name: 'Açaí 500ml', description: 'Açaí com 3 acompanhamentos à escolha', price: 22.90, image_url: null, is_available: true },
        ],
      },
      {
        id: 'cat10',
        restaurant_id: '4',
        name: 'Sucos',
        sort_order: 2,
        products: [
          { id: 'p18', category_id: 'cat10', restaurant_id: '4', name: 'Suco Detox', description: 'Couve, limão, gengibre e maçã', price: 12.90, image_url: null, is_available: true },
          { id: 'p19', category_id: 'cat10', restaurant_id: '4', name: 'Vitamina de Banana', description: 'Banana, aveia, mel e leite', price: 11.90, image_url: null, is_available: true },
        ],
      },
    ],
  },
};

export default function RestaurantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const navigation = useNavigation();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const sectionListRef = useRef<SectionList>(null);

  const data = MOCK_DATA[id ?? ''];
  const addItem = useCartStore((s) => s.addItem);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const cartItems = useCartStore((s) => s.items);
  const cartRestaurantId = useCartStore((s) => s.restaurantId);

  useEffect(() => {
    if (data) {
      navigation.setOptions({ title: data.restaurant.name });
      setActiveCategory(data.menu[0]?.id ?? null);
    }
  }, [data, navigation]);

  if (!data) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Restaurante não encontrado</Text>
      </View>
    );
  }

  const { restaurant, menu } = data;
  const theme = RESTAURANT_THEMES[restaurant.id] ?? DEFAULT_THEME;

  const getQuantity = (productId: string) => {
    const item = cartItems.find((i) => i.product.id === productId);
    return item?.quantity ?? 0;
  };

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
    if (qty <= 1) {
      removeItem(product.id);
    } else {
      updateQuantity(product.id, qty - 1);
    }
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
      {/* Header do restaurante */}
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

      {/* Lista de produtos por categoria */}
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
          if (viewableItems.length > 0) {
            const firstSection = viewableItems[0]?.section;
            if (firstSection?.id) {
              setActiveCategory(firstSection.id);
            }
          }
        }}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
      />

      {/* Botão flutuante do carrinho */}
      <CartFloatingButton />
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
  },
  errorText: {
    fontSize: 16,
    color: Colors.gray[600],
  },
  header: {
    backgroundColor: Colors.white,
    padding: 16,
  },
  imagePlaceholder: {
    height: 160,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
    overflow: 'hidden',
  },
  bannerEmoji: {
    fontSize: 64,
  },
  closedOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  headerInfo: {
    gap: 6,
  },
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
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.white,
  },
  description: {
    fontSize: 14,
    color: Colors.gray[600],
    lineHeight: 20,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  address: {
    fontSize: 13,
    color: Colors.gray[500],
  },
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
  categoryTabActive: {
    borderBottomColor: Colors.primary,
  },
  categoryTabText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.gray[500],
  },
  categoryTabTextActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
  sectionHeader: {
    backgroundColor: Colors.gray[100],
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.secondary,
  },
});
