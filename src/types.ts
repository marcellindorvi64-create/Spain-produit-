export interface Product {
  id: number;
  name: string;
  price: number;
  desc: string;
  longDesc?: string;
  img: string;
  category: 'charcuterie' | 'epicerie' | 'confiserie';
  origin: string;
  weight: string;
  nutrition: {
    energy: string;
    fat: string;
    carbs: string;
    protein: string;
  };
  pairings: string[];
  stars: number;
  reviewCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  client: {
    name: string;
    address: string;
    phone: string;
    email: string;
    deliverySpeed: 'standard' | 'express';
    note?: string;
  };
  status: 'pending' | 'preparing' | 'shipped' | 'delivered';
  estimatedDelivery: string;
}

export interface PromoCode {
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  description: string;
  minSpend?: number;
}
