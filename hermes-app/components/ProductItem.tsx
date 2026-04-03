import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { Product } from '../types/database';

// Paleta de cores para placeholders de produto
const PLACEHOLDER_COLORS = [
  '#FFE0CC', '#D0EBFF', '#D3F9D8', '#FFF3BF', '#FFD6E7', '#E8D5FF',
];

function getPlaceholderColor(id: string) {
  const index = id.charCodeAt(id.length - 1) % PLACEHOLDER_COLORS.length;
  return PLACEHOLDER_COLORS[index];
}

interface Props {
  product: Product;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}

export function ProductItem({ product, quantity, onAdd, onRemove }: Props) {
  const formatPrice = (price: number) =>
    `R$ ${price.toFixed(2).replace('.', ',')}`;

  return (
    <View style={[styles.container, !product.is_available && styles.unavailable]}>
      {/* Thumbnail colorida */}
      <View
        style={[
          styles.thumbnail,
          { backgroundColor: getPlaceholderColor(product.id) },
        ]}
      >
        <Ionicons name="fast-food" size={22} color="rgba(0,0,0,0.2)" />
      </View>

      <View style={styles.info}>
        <Text style={styles.name}>{product.name}</Text>
        {product.description ? (
          <Text style={styles.description} numberOfLines={2}>
            {product.description}
          </Text>
        ) : null}
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
      </View>

      <View style={styles.actions}>
        {!product.is_available ? (
          <Text style={styles.unavailableText}>Indisponível</Text>
        ) : quantity > 0 ? (
          <View style={styles.quantityControl}>
            <TouchableOpacity style={styles.quantityButton} onPress={onRemove}>
              <Ionicons name="remove" size={18} color={Colors.primary} />
            </TouchableOpacity>
            <Text style={styles.quantity}>{quantity}</Text>
            <TouchableOpacity style={styles.quantityButtonFilled} onPress={onAdd}>
              <Ionicons name="add" size={18} color={Colors.white} />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.addButton} onPress={onAdd}>
            <Ionicons name="add" size={20} color={Colors.primary} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[100],
    alignItems: 'center',
    gap: 12,
  },
  unavailable: {
    opacity: 0.5,
  },
  thumbnail: {
    width: 64,
    height: 64,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  info: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.secondary,
  },
  description: {
    fontSize: 13,
    color: Colors.gray[600],
    lineHeight: 18,
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.primary,
    marginTop: 4,
  },
  actions: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonFilled: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantity: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.secondary,
    minWidth: 20,
    textAlign: 'center',
  },
  unavailableText: {
    fontSize: 12,
    color: Colors.gray[500],
    fontStyle: 'italic',
  },
});
