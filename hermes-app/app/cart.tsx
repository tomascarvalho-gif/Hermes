import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { useCartStore } from '../stores/cartStore';
import { CartItem as CartItemType, OrderType } from '../types/database';

function CartItemRow({ item }: { item: CartItemType }) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  const formatPrice = (price: number) =>
    `R$ ${price.toFixed(2).replace('.', ',')}`;

  return (
    <View style={styles.itemCard}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.product.name}</Text>
        <Text style={styles.itemPrice}>
          {formatPrice(item.product.price)}
        </Text>
      </View>

      <View style={styles.itemActions}>
        <View style={styles.quantityControl}>
          <TouchableOpacity
            style={styles.qtyButton}
            onPress={() => {
              if (item.quantity <= 1) {
                removeItem(item.product.id);
              } else {
                updateQuantity(item.product.id, item.quantity - 1);
              }
            }}
          >
            <Ionicons
              name={item.quantity <= 1 ? 'trash-outline' : 'remove'}
              size={16}
              color={item.quantity <= 1 ? Colors.error : Colors.primary}
            />
          </TouchableOpacity>
          <Text style={styles.qtyText}>{item.quantity}</Text>
          <TouchableOpacity
            style={styles.qtyButtonFilled}
            onPress={() => updateQuantity(item.product.id, item.quantity + 1)}
          >
            <Ionicons name="add" size={16} color={Colors.white} />
          </TouchableOpacity>
        </View>
        <Text style={styles.subtotal}>
          {formatPrice(item.product.price * item.quantity)}
        </Text>
      </View>
    </View>
  );
}

export default function CartScreen() {
  const items = useCartStore((s) => s.items);
  const restaurantName = useCartStore((s) => s.restaurantName);
  const orderType = useCartStore((s) => s.orderType);
  const setOrderType = useCartStore((s) => s.setOrderType);
  const clearCart = useCartStore((s) => s.clearCart);
  const total = useCartStore((s) => s.getTotal());
  const itemCount = useCartStore((s) => s.getItemCount());

  const formatPrice = (price: number) =>
    `R$ ${price.toFixed(2).replace('.', ',')}`;

  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="cart-outline" size={72} color={Colors.gray[300]} />
        <Text style={styles.emptyTitle}>Seu carrinho está vazio</Text>
        <Text style={styles.emptySubtitle}>
          Adicione itens de um restaurante para começar
        </Text>
        <TouchableOpacity
          style={styles.browseButton}
          onPress={() => router.back()}
        >
          <Text style={styles.browseButtonText}>Ver restaurantes</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const orderTypeOptions: { value: OrderType; label: string; icon: string }[] = [
    { value: 'dine_in', label: 'Comer no local', icon: 'restaurant' },
    { value: 'takeaway', label: 'Levar para casa', icon: 'bag-handle' },
  ];

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.product.id}
        renderItem={({ item }) => <CartItemRow item={item} />}
        ListHeaderComponent={
          <>
            {/* Restaurante */}
            <View style={styles.restaurantHeader}>
              <Ionicons name="restaurant" size={20} color={Colors.primary} />
              <Text style={styles.restaurantName}>{restaurantName}</Text>
              <TouchableOpacity onPress={clearCart}>
                <Text style={styles.clearText}>Limpar</Text>
              </TouchableOpacity>
            </View>

            {/* Tipo de pedido */}
            <View style={styles.orderTypeSection}>
              <Text style={styles.sectionTitle}>Como deseja receber?</Text>
              <View style={styles.orderTypeOptions}>
                {orderTypeOptions.map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    style={[
                      styles.orderTypeButton,
                      orderType === option.value && styles.orderTypeButtonActive,
                    ]}
                    onPress={() => setOrderType(option.value)}
                  >
                    <Ionicons
                      name={option.icon as any}
                      size={22}
                      color={
                        orderType === option.value
                          ? Colors.primary
                          : Colors.gray[500]
                      }
                    />
                    <Text
                      style={[
                        styles.orderTypeText,
                        orderType === option.value && styles.orderTypeTextActive,
                      ]}
                    >
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Título da seção de itens */}
            <View style={styles.itemsSectionHeader}>
              <Text style={styles.sectionTitle}>
                Seus itens ({itemCount})
              </Text>
            </View>
          </>
        }
        ListFooterComponent={
          <View style={styles.footer}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>{formatPrice(total)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Taxa de serviço</Text>
              <Text style={styles.summaryValueFree}>Grátis</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{formatPrice(total)}</Text>
            </View>
          </View>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Botão de checkout */}
      <View style={styles.checkoutBar}>
        <TouchableOpacity
          style={styles.checkoutButton}
          onPress={() => router.push('/checkout')}
          activeOpacity={0.85}
        >
          <Text style={styles.checkoutButtonText}>
            Ir para pagamento • {formatPrice(total)}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
    paddingHorizontal: 32,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.secondary,
    marginTop: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.gray[600],
    textAlign: 'center',
  },
  browseButton: {
    marginTop: 16,
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  browseButtonText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: 100,
  },
  restaurantHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[100],
  },
  restaurantName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: Colors.secondary,
  },
  clearText: {
    fontSize: 14,
    color: Colors.error,
    fontWeight: '500',
  },
  orderTypeSection: {
    backgroundColor: Colors.white,
    padding: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.secondary,
    marginBottom: 12,
  },
  orderTypeOptions: {
    flexDirection: 'row',
    gap: 10,
  },
  orderTypeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: Colors.gray[300],
    backgroundColor: Colors.white,
  },
  orderTypeButtonActive: {
    borderColor: Colors.primary,
    backgroundColor: '#FFF5F0',
  },
  orderTypeText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.gray[500],
  },
  orderTypeTextActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
  itemsSectionHeader: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 4,
  },
  itemCard: {
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[100],
  },
  itemInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.secondary,
    flex: 1,
    marginRight: 8,
  },
  itemPrice: {
    fontSize: 13,
    color: Colors.gray[600],
  },
  itemActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  qtyButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: Colors.gray[300],
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyButtonFilled: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.secondary,
    minWidth: 20,
    textAlign: 'center',
  },
  subtotal: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.secondary,
  },
  footer: {
    backgroundColor: Colors.white,
    padding: 16,
    marginTop: 8,
    gap: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontSize: 14,
    color: Colors.gray[600],
  },
  summaryValue: {
    fontSize: 14,
    color: Colors.secondary,
  },
  summaryValueFree: {
    fontSize: 14,
    color: Colors.success,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.gray[200],
    marginVertical: 4,
  },
  totalLabel: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.secondary,
  },
  totalValue: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.primary,
  },
  checkoutBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.gray[200],
  },
  checkoutButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
});
