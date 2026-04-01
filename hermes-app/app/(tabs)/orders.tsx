import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';

export default function OrdersScreen() {
  return (
    <View style={styles.container}>
      <Ionicons name="receipt-outline" size={64} color={Colors.gray[400]} />
      <Text style={styles.title}>Nenhum pedido ainda</Text>
      <Text style={styles.subtitle}>
        Seus pedidos aparecerão aqui
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.secondary,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.gray[600],
  },
});
