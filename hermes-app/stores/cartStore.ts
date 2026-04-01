import { create } from 'zustand';
import { CartItem, Product, OrderType } from '../types/database';

interface CartState {
  items: CartItem[];
  restaurantId: string | null;
  restaurantName: string | null;
  orderType: OrderType;

  addItem: (product: Product, restaurantId: string, restaurantName: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  setOrderType: (type: OrderType) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  restaurantId: null,
  restaurantName: null,
  orderType: 'takeaway',

  addItem: (product, restaurantId, restaurantName) => {
    const { items, restaurantId: currentRestaurantId } = get();

    // Se o carrinho tem itens de outro restaurante, limpa primeiro
    if (currentRestaurantId && currentRestaurantId !== restaurantId) {
      set({
        items: [{ product, quantity: 1 }],
        restaurantId,
        restaurantName,
      });
      return;
    }

    const existingItem = items.find((item) => item.product.id === product.id);
    if (existingItem) {
      set({
        items: items.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      });
    } else {
      set({
        items: [...items, { product, quantity: 1 }],
        restaurantId,
        restaurantName,
      });
    }
  },

  removeItem: (productId) => {
    const { items } = get();
    const newItems = items.filter((item) => item.product.id !== productId);
    if (newItems.length === 0) {
      set({ items: [], restaurantId: null, restaurantName: null });
    } else {
      set({ items: newItems });
    }
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(productId);
      return;
    }
    set({
      items: get().items.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      ),
    });
  },

  setOrderType: (type) => set({ orderType: type }),

  clearCart: () =>
    set({ items: [], restaurantId: null, restaurantName: null }),

  getTotal: () =>
    get().items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    ),

  getItemCount: () =>
    get().items.reduce((count, item) => count + item.quantity, 0),
}));
