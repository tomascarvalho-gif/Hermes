import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { useCartStore } from '../stores/cartStore';

export function CartFloatingButton() {
  const itemCount = useCartStore((s) => s.getItemCount());
  const total = useCartStore((s) => s.getTotal());

  if (itemCount === 0) return null;

  const formatPrice = (price: number) =>
    `R$ ${price.toFixed(2).replace('.', ',')}`;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => router.push('/cart')}
      activeOpacity={0.85}
    >
      <Ionicons name="cart" size={22} color={Colors.white} />
      <Text style={styles.text}>
        Ver carrinho ({itemCount} {itemCount === 1 ? 'item' : 'itens'})
      </Text>
      <Text style={styles.price}>{formatPrice(total)}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 18,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  text: {
    flex: 1,
    color: Colors.white,
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 10,
  },
  price: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
});
