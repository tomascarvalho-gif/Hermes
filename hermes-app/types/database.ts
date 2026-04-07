export interface Profile {
  id: string;
  name: string;
  phone: string | null;
  created_at: string;
}

export interface Restaurant {
  id: string;
  name: string;
  description: string;
  image_url: string | null;
  latitude: number;
  longitude: number;
  address: string;
  phone: string | null;
  opening_hours: Record<string, { open: string; close: string }> | null;
  is_open: boolean;
  cuisine_type: string;
  delivery_time_min: number | null;
  delivery_time_max: number | null;
  created_at: string;
}

export interface Category {
  id: string;
  restaurant_id: string;
  name: string;
  sort_order: number;
}

export interface Product {
  id: string;
  category_id: string;
  restaurant_id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  is_available: boolean;
}

export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'picked_up';
export type OrderType = 'dine_in' | 'takeaway';
export type PaymentMethod = 'pix' | 'card';
export type PaymentStatus = 'pending' | 'paid';

export interface Order {
  id: string;
  user_id: string;
  restaurant_id: string;
  status: OrderStatus;
  order_type: OrderType;
  total: number;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  created_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  subtotal: number;
}

// Tipos auxiliares para joins
export interface CategoryWithProducts extends Category {
  products: Product[];
}

export interface OrderWithItems extends Order {
  order_items: (OrderItem & { product: Product })[];
  restaurant: Restaurant;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
