export interface FoodItem {
  id: string;
  name: string;
  restaurant: string;
  platform: 'Swiggy' | 'Zomato' | 'Uber Eats' | 'DoorDash';
  price: number;
  rating: number;
  deliveryTime: string;
  image: string;
  category: string;
  description: string;
}

export interface CartItem extends FoodItem {
  quantity: number;
}

export interface OutletPickupInfo {
  outlet: string;
  token: number;
  state: 'placed' | 'preparing' | 'ready';
  readyIn: number;
  readyTime: string;
  items: CartItem[];
  counter?: string; // Counter number for pickup
}

export interface OrderConfirmation {
  orderId: string;
  total: number;
  paymentMethod: string;
  outlets: OutletPickupInfo[];
  timestamp: Date;
}

export interface OrderTracking {
  orderId: string;
  status: 'confirmed' | 'preparing' | 'ready';
  outlets: OutletPickupInfo[];
  timestamp: Date;
}

export interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  foodItems?: FoodItem[];
  orderConfirmation?: OrderConfirmation;
  orderTracking?: OrderTracking; // New: for showing live status updates
  reorderData?: {
    orderId: string;
    items: CartItem[];
  };
  timestamp: Date;
}