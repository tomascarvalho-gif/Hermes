import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/Colors';

export default function CartScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Carrinho vazio</Text>
      <Text style={styles.subtitle}>Será implementado em breve</Text>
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
    fontSize: 20,
    fontWeight: '600',
    color: Colors.secondary,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.gray[600],
  },
});
