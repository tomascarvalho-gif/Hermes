import { useEffect, useState } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Toast from 'react-native-toast-message';
import { Colors } from '../constants/Colors';
import { useAuthStore } from '../stores/authStore';
import { SplashAnimation } from '../components/SplashAnimation';

function useProtectedRoute() {
  const router = useRouter();
  const segments = useSegments();
  const { session, initialized, isGuest } = useAuthStore();

  useEffect(() => {
    if (!initialized) return;
    const inAuth = segments[0] === '(auth)';
    const canAccess = session || isGuest;
    if (!canAccess && !inAuth) {
      router.replace('/(auth)/login');
    } else if (canAccess && inAuth) {
      router.replace('/(tabs)/home');
    }
  }, [session, isGuest, initialized, segments]);
}

export default function RootLayout() {
  const initialize = useAuthStore((s) => s.initialize);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const unsubscribe = initialize();
    return unsubscribe;
  }, []);

  useProtectedRoute();

  return (
    <>
      <StatusBar style={showSplash ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.white },
          headerTintColor: Colors.secondary,
          headerTitleStyle: { fontWeight: '600' },
          contentStyle: { backgroundColor: Colors.background },
        }}
      >
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="restaurant/[id]"
          options={{ title: 'Restaurante' }}
        />
        <Stack.Screen name="trail/[slug]" options={{ title: 'Trilha' }} />
        <Stack.Screen name="cart" options={{ title: 'Carrinho' }} />
        <Stack.Screen name="checkout" options={{ title: 'Pagamento' }} />
        <Stack.Screen
          name="order/[id]"
          options={{ title: 'Acompanhar Pedido' }}
        />
      </Stack>
      <Toast />
      {showSplash && (
        <SplashAnimation onComplete={() => setShowSplash(false)} />
      )}
    </>
  );
}
