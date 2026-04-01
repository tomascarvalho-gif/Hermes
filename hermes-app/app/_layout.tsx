import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Toast from 'react-native-toast-message';
import { Colors } from '../constants/Colors';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.white },
          headerTintColor: Colors.secondary,
          headerTitleStyle: { fontWeight: '600' },
          contentStyle: { backgroundColor: Colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="restaurant/[id]"
          options={{ title: 'Restaurante' }}
        />
        <Stack.Screen name="cart" options={{ title: 'Carrinho' }} />
        <Stack.Screen name="checkout" options={{ title: 'Pagamento' }} />
        <Stack.Screen
          name="order/[id]"
          options={{ title: 'Acompanhar Pedido' }}
        />
      </Stack>
      <Toast />
    </>
  );
}
