import { CartItem } from './cart-item.model';

export interface CustomerInfo {
  name: string;
  phone: string;
  email: string;
}

export interface DeliveryAddress {
  line1: string;
  city: string;
  pincode: string;
}

export type OrderType = 'delivery' | 'pickup';
export type PaymentMethod = 'card' | 'upi';

export interface OrderPayload {
  items: CartItem[];
  customer: CustomerInfo;
  orderType: OrderType;
  address?: DeliveryAddress;
  paymentMethod: PaymentMethod;
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
}

export interface Order extends OrderPayload {
  id: string;
  createdAt: string;
}
