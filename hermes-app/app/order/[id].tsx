import { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { OrderStatus } from '../../types/database';

const STATUSES: { key: OrderStatus; label: string; icon: string }[] = [
  { key: 'confirmed', label: 'Pedido confirmado', icon: 'checkmark-circle' },
  { key: 'preparing', label: 'Em preparo', icon: 'flame' },
  { key: 'ready', label: 'Pronto para retirada', icon: 'bag-check' },
];

export default function OrderTrackingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [currentStatus, setCurrentStatus] = useState<OrderStatus>('confirmed');

  // Simula a mudança de status automaticamente
  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentStatus('preparing'), 5000);
    const timer2 = setTimeout(() => setCurrentStatus('ready'), 12000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const currentIndex = STATUSES.findIndex((s) => s.key === currentStatus);

  return (
    <View style={styles.container}>
      {/* Header do pedido */}
      <View style={styles.header}>
        <View style={styles.iconCircle}>
          <Ionicons
            name={
              currentStatus === 'ready'
                ? 'checkmark-circle'
                : 'time'
            }
            size={48}
            color={currentStatus === 'ready' ? Colors.success : Colors.primary}
          />
        </View>
        <Text style={styles.title}>
          {currentStatus === 'ready'
            ? 'Seu pedido está pronto!'
            : 'Preparando seu pedido...'}
        </Text>
        <Text style={styles.orderId}>Pedido #{id}</Text>
      </View>

      {/* Timeline de status */}
      <View style={styles.timeline}>
        {STATUSES.map((status, index) => {
          const isCompleted = index <= currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <View key={status.key} style={styles.timelineItem}>
              {/* Linha conectora */}
              {index > 0 && (
                <View
                  style={[
                    styles.timelineLine,
                    isCompleted && styles.timelineLineActive,
                  ]}
                />
              )}

              {/* Bolinha */}
              <View
                style={[
                  styles.timelineDot,
                  isCompleted && styles.timelineDotActive,
                  isCurrent && styles.timelineDotCurrent,
                ]}
              >
                {isCompleted && (
                  <Ionicons
                    name={status.icon as any}
                    size={18}
                    color={Colors.white}
                  />
                )}
              </View>

              {/* Label */}
              <Text
                style={[
                  styles.timelineLabel,
                  isCompleted && styles.timelineLabelActive,
                  isCurrent && styles.timelineLabelCurrent,
                ]}
              >
                {status.label}
              </Text>
            </View>
          );
        })}
      </View>

      {/* Dica */}
      <View style={styles.tipCard}>
        <Ionicons name="information-circle" size={20} color={Colors.primary} />
        <Text style={styles.tipText}>
          {currentStatus === 'ready'
            ? 'Dirija-se ao balcão e informe o número do pedido para retirar.'
            : 'Você receberá uma notificação quando seu pedido estiver pronto. Aguarde!'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.white,
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 16,
    gap: 8,
  },
  iconCircle: {
    marginBottom: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.secondary,
    textAlign: 'center',
  },
  orderId: {
    fontSize: 14,
    color: Colors.gray[500],
  },
  timeline: {
    backgroundColor: Colors.white,
    marginTop: 8,
    paddingVertical: 24,
    paddingHorizontal: 24,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  timelineLine: {
    position: 'absolute',
    left: 17,
    top: -24,
    width: 2,
    height: 24,
    backgroundColor: Colors.gray[300],
  },
  timelineLineActive: {
    backgroundColor: Colors.primary,
  },
  timelineDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.gray[300],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  timelineDotActive: {
    backgroundColor: Colors.primary,
  },
  timelineDotCurrent: {
    backgroundColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  timelineLabel: {
    fontSize: 15,
    color: Colors.gray[500],
    fontWeight: '500',
  },
  timelineLabelActive: {
    color: Colors.secondary,
  },
  timelineLabelCurrent: {
    color: Colors.primary,
    fontWeight: '700',
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    margin: 16,
    padding: 14,
    backgroundColor: '#FFF5F0',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FFD4BC',
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: Colors.secondary,
    lineHeight: 20,
  },
});
