import { Injectable } from '@angular/core';
import { ORDERS_KEY } from '../constants/app.constants';
import { Order, OrderPayload } from '../models/order.model';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  placeOrder(data: OrderPayload): Order {
    const order: Order = {
      ...data,
      id: 'ORD' + Date.now(),
      createdAt: new Date().toISOString(),
    };
    const list = this.getStoredOrders();
    list.push(order);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(list));
    return order;
  }

  getOrderById(id: string): Order | undefined {
    return this.getStoredOrders().find((order: Order) => order.id === id);
  }

  private getStoredOrders(): Order[] {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) {
      return [];
    }
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as Order[]) : [];
    } catch {
      return [];
    }
  }
}
