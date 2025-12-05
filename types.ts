
// Matches Entities from Phase 2 & 4 Reports strict 3NF Compliance

export interface User {
  user_id: number; // PK
  name: string;
  email: string;
  phone: string;
}

export interface Restaurant {
  restaurant_id: number; // PK
  name: string;
  cuisine: string;
  location: string;
  // UI Fields (Extensions for App functionality)
  image_url: string;
  rating: number;
  delivery_time: string;
  tags: string[];
}

export interface MenuItem {
  item_id: number; // PK
  restaurant_id: number; // FK -> Restaurant
  name: string;
  price: number;
  description?: string;
  image_url?: string;
}

export type OrderStatus = 'Placed' | 'Preparing' | 'Delivered' | 'Cancelled';

export interface Order {
  order_id: number; // PK
  user_id: number; // FK -> User
  restaurant_id: number; // FK -> Restaurant
  order_date: string; // ISO String
  status: OrderStatus;
  total_amount: number;
}

// NEW ENTITY: Payment (Separated from Order to satisfy 3NF)
export interface Payment {
  payment_id: number; // PK
  order_id: number; // FK -> Order
  amount: number;
  payment_method: 'CARD' | 'CASH' | 'ONLINE';
  payment_status: 'SUCCESS' | 'PENDING' | 'FAILED';
  transaction_ref: string;
  payment_date: string;
}

// Weak Entity / Bridge Table
export interface OrderItem {
  order_id: number; // FK (Part of Composite PK)
  item_id: number; // FK (Part of Composite PK)
  quantity: number;
}

// Helper type for the Join Query visualization
export interface OrderDetailView {
  customer: string;
  restaurant: string;
  order_date: string;
  total_amount: number;
  status: string;
  order_id: number;
  // Payment Details joined from Payment Table
  transaction_ref: string;
  payment_status: string;
  payment_method: string;
}

// Helper for Aggregate Query
export interface ItemPopularity {
  name: string;
  order_count: number;
}
