import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { useCartStore } from '../stores/cartStore';
import { PaymentMethod } from '../types/database';
import Toast from 'react-native-toast-message';

export default function CheckoutScreen() {
  const items = useCartStore((s) => s.items);
  const restaurantName = useCartStore((s) => s.restaurantName);
  const orderType = useCartStore((s) => s.orderType);
  const total = useCartStore((s) => s.getTotal());
  const itemCount = useCartStore((s) => s.getItemCount());
  const clearCart = useCartStore((s) => s.clearCart);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix');
  const [processing, setProcessing] = useState(false);

  const formatPrice = (price: number) =>
    `R$ ${price.toFixed(2).replace('.', ',')}`;

  if (items.length === 0) {
    router.replace('/cart');
    return null;
  }

  const paymentOptions: { value: PaymentMethod; label: string; icon: string; description: string }[] = [
    {
      value: 'pix',
      label: 'Pix',
      icon: 'qr-code',
      description: 'Pagamento instantâneo',
    },
    {
      value: 'card',
      label: 'Cartão',
      icon: 'card',
      description: 'Crédito ou débito',
    },
  ];

  const handleConfirmOrder = async () => {
    setProcessing(true);

    // Simula processamento de pagamento (2 segundos)
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Gera um ID mock para o pedido
    const mockOrderId = Math.random().toString(36).substring(2, 10);

    clearCart();
    setProcessing(false);

    Toast.show({
      type: 'success',
      text1: 'Pedido confirmado!',
      text2: 'Acompanhe o status do seu pedido.',
    });

    router.replace(`/order/${mockOrderId}`);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Resumo do pedido */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Resumo do pedido</Text>

          <View style={styles.restaurantRow}>
            <Ionicons name="restaurant" size={18} color={Colors.primary} />
            <Text style={styles.restaurantName}>{restaurantName}</Text>
          </View>

          <View style={styles.orderTypeRow}>
            <Ionicons
              name={orderType === 'dine_in' ? 'restaurant' : 'bag-handle'}
              size={16}
              color={Colors.gray[600]}
            />
            <Text style={styles.orderTypeText}>
              {orderType === 'dine_in' ? 'Comer no local' : 'Retirar para levar'}
            </Text>
          </View>

          <View style={styles.divider} />

          {items.map((item) => (
            <View key={item.product.id} style={styles.itemRow}>
              <Text style={styles.itemQty}>{item.quantity}x</Text>
              <Text style={styles.itemName}>{item.product.name}</Text>
              <Text style={styles.itemSubtotal}>
                {formatPrice(item.product.price * item.quantity)}
              </Text>
            </View>
          ))}

          <View style={styles.divider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>
              Total ({itemCount} {itemCount === 1 ? 'item' : 'itens'})
            </Text>
            <Text style={styles.totalValue}>{formatPrice(total)}</Text>
          </View>
        </View>

        {/* Forma de pagamento */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Forma de pagamento</Text>

          {paymentOptions.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.paymentOption,
                paymentMethod === option.value && styles.paymentOptionActive,
              ]}
              onPress={() => setPaymentMethod(option.value)}
            >
              <View style={styles.paymentIconContainer}>
                <Ionicons
                  name={option.icon as any}
                  size={24}
                  color={
                    paymentMethod === option.value
                      ? Colors.primary
                      : Colors.gray[500]
                  }
                />
              </View>
              <View style={styles.paymentInfo}>
                <Text
                  style={[
                    styles.paymentLabel,
                    paymentMethod === option.value && styles.paymentLabelActive,
                  ]}
                >
                  {option.label}
                </Text>
                <Text style={styles.paymentDescription}>
                  {option.description}
                </Text>
              </View>
              <View
                style={[
                  styles.radio,
                  paymentMethod === option.value && styles.radioActive,
                ]}
              >
                {paymentMethod === option.value && (
                  <View style={styles.radioInner} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Info do pagamento mock */}
        <View style={styles.mockBanner}>
          <Ionicons name="information-circle" size={18} color={Colors.gray[600]} />
          <Text style={styles.mockText}>
            Modo demonstração — nenhuma cobrança real será feita.
          </Text>
        </View>
      </ScrollView>

      {/* Botão confirmar */}
      <View style={styles.confirmBar}>
        <TouchableOpacity
          style={[styles.confirmButton, processing && styles.confirmButtonDisabled]}
          onPress={handleConfirmOrder}
          activeOpacity={0.85}
          disabled={processing}
        >
          {processing ? (
            <View style={styles.processingRow}>
              <ActivityIndicator size="small" color={Colors.white} />
              <Text style={styles.confirmButtonText}>Processando...</Text>
            </View>
          ) : (
            <Text style={styles.confirmButtonText}>
              Confirmar pedido • {formatPrice(total)}
            </Text>
          )}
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
  scrollContent: {
    paddingBottom: 100,
  },
  section: {
    backgroundColor: Colors.white,
    padding: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.secondary,
    marginBottom: 14,
  },
  restaurantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  restaurantName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.secondary,
  },
  orderTypeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  orderTypeText: {
    fontSize: 14,
    color: Colors.gray[600],
  },
  divider: {
    height: 1,
    backgroundColor: Colors.gray[200],
    marginVertical: 12,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  itemQty: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
    width: 30,
  },
  itemName: {
    fontSize: 14,
    color: Colors.secondary,
    flex: 1,
  },
  itemSubtotal: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.secondary,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.secondary,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primary,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.gray[200],
    marginBottom: 10,
  },
  paymentOptionActive: {
    borderColor: Colors.primary,
    backgroundColor: '#FFF5F0',
  },
  paymentIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.secondary,
  },
  paymentLabelActive: {
    color: Colors.primary,
  },
  paymentDescription: {
    fontSize: 12,
    color: Colors.gray[500],
    marginTop: 2,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: Colors.gray[400],
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioActive: {
    borderColor: Colors.primary,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primary,
  },
  mockBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    margin: 16,
    padding: 12,
    backgroundColor: Colors.gray[100],
    borderRadius: 10,
  },
  mockText: {
    flex: 1,
    fontSize: 13,
    color: Colors.gray[600],
  },
  confirmBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.gray[200],
  },
  confirmButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  confirmButtonDisabled: {
    backgroundColor: Colors.gray[400],
  },
  confirmButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  processingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
});
