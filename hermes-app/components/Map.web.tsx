import { useEffect, useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors } from '../constants/Colors';
import { Restaurant } from '../types/database';

const MAP_ID = 'hermes-leaflet-map';

const RESTAURANT_EMOJIS: Record<string, string> = {
  '11111111-1111-1111-1111-111111111111': '🍔',
  '22222222-2222-2222-2222-222222222222': '🍣',
  '33333333-3333-3333-3333-333333333333': '🍕',
  '44444444-4444-4444-4444-444444444444': '🍇',
};

interface Props {
  restaurants: Restaurant[];
  userLatitude?: number;
  userLongitude?: number;
  onRestaurantPress: (restaurant: Restaurant) => void;
}

export default function MapWeb({
  restaurants,
  userLatitude,
  userLongitude,
  onRestaurantPress,
}: Props) {
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (mapInstanceRef.current) return; // já inicializado

    const container = document.getElementById(MAP_ID);
    if (!container) return;

    // Injeta o CSS do Leaflet dinamicamente
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    // Carrega o Leaflet via import dinâmico
    import('leaflet').then((mod) => {
      const L = (mod as any).default ?? mod;

      const centerLat = userLatitude ?? restaurants[0]?.latitude ?? -23.5505;
      const centerLng = userLongitude ?? restaurants[0]?.longitude ?? -46.6333;

      const map = L.map(container, {
        center: [centerLat, centerLng],
        zoom: 15,
        zoomControl: true,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);

      restaurants.forEach((restaurant) => {
        const emoji = RESTAURANT_EMOJIS[restaurant.id] ?? '🍽️';
        const borderColor = restaurant.is_open ? Colors.primary : Colors.gray[400];
        const statusColor = restaurant.is_open ? Colors.success : Colors.gray[400];
        const statusLabel = restaurant.is_open ? 'Aberto' : 'Fechado';

        const icon = L.divIcon({
          html: `
            <div style="
              width:44px;height:44px;border-radius:50%;
              background:white;
              border:2.5px solid ${borderColor};
              display:flex;justify-content:center;align-items:center;
              font-size:22px;
              box-shadow:0 3px 10px rgba(0,0,0,0.2);
              cursor:pointer;
            ">${emoji}</div>`,
          className: '',
          iconSize: [44, 44],
          iconAnchor: [22, 22],
          popupAnchor: [0, -24],
        });

        const marker = L.marker([restaurant.latitude, restaurant.longitude], { icon });

        marker.bindPopup(`
          <div style="min-width:190px;padding:6px 2px;font-family:system-ui,sans-serif">
            <div style="font-size:16px;font-weight:700;color:#2D3436;margin-bottom:4px">${restaurant.name}</div>
            <div style="font-size:12px;color:#868E96;line-height:1.4;margin-bottom:10px">${restaurant.description}</div>
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span style="
                background:${statusColor};color:white;
                padding:3px 10px;border-radius:12px;
                font-size:11px;font-weight:600
              ">${statusLabel}</span>
              <button
                onclick="window.__hermesNav('${restaurant.id}')"
                style="
                  background:#FF6B35;color:white;border:none;
                  padding:6px 12px;border-radius:8px;
                  font-size:12px;font-weight:600;cursor:pointer
                "
              >Ver cardápio →</button>
            </div>
          </div>
        `, { maxWidth: 220 });

        marker.addTo(map);
      });

      mapInstanceRef.current = map;
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Expõe callback para o botão dentro do popup do Leaflet
  useEffect(() => {
    (window as any).__hermesNav = (id: string) => {
      const restaurant = restaurants.find((r) => r.id === id);
      if (restaurant) onRestaurantPress(restaurant);
    };
  }, [restaurants, onRestaurantPress]);

  return (
    <View style={styles.container}>
      <View nativeID={MAP_ID} style={styles.map} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1, width: '100%' as any },
});
