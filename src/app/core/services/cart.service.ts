import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CART_KEY, GST_RATE, MAX_QUANTITY } from '../constants/app.constants';
import { CartItem } from '../models/cart-item.model';
import { FoodItem } from '../models/food-item.model';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cartSubject = new BehaviorSubject<CartItem[]>(this.getStoredCart());

  items$: Observable<CartItem[]> = this.cartSubject.asObservable();
  count$: Observable<number> = this.items$.pipe(
    map((list: CartItem[]) =>
      list.reduce((sum: number, entry: CartItem) => sum + entry.quantity, 0)
    )
  );
  subtotal$: Observable<number> = this.items$.pipe(
    map((list: CartItem[]) => this.calculateSubtotal(list))
  );
  tax$: Observable<number> = this.subtotal$.pipe(
    map((subtotal: number) => this.calculateTax(subtotal))
  );

  getItemsSnapshot(): CartItem[] {
    return this.cartSubject.value;
  }

  addItem(item: FoodItem, quantity: number = 1): boolean {
    const list = this.cartSubject.value;
    const index = list.findIndex((entry: CartItem) => entry.item.id === item.id);

    if (index > -1) {
      if (list[index].quantity >= MAX_QUANTITY) {
        return false;
      }
      const nextQty = Math.min(list[index].quantity + quantity, MAX_QUANTITY);
      const updated = list.map((entry: CartItem, i: number) =>
        i === index ? { ...entry, quantity: nextQty } : entry
      );
      this.saveCart(updated);
      return true;
    }

    const startQty = Math.min(Math.max(quantity, 1), MAX_QUANTITY);
    this.saveCart([...list, { item, quantity: startQty }]);
    return true;
  }

  updateQuantity(itemId: string, quantity: number): void {
    const list = this.cartSubject.value;
    if (quantity <= 0) {
      this.saveCart(list.filter((entry: CartItem) => entry.item.id !== itemId));
      return;
    }

    const safeQty = Math.min(quantity, MAX_QUANTITY);
    const updated = list.map((entry: CartItem) =>
      entry.item.id === itemId ? { ...entry, quantity: safeQty } : entry
    );
    this.saveCart(updated);
  }

  removeItem(itemId: string): void {
    const updated = this.cartSubject.value.filter(
      (entry: CartItem) => entry.item.id !== itemId
    );
    this.saveCart(updated);
  }

  clearCart(): void {
    this.saveCart([]);
  }

  calculateSubtotal(list: CartItem[]): number {
    const sum = list.reduce(
      (total: number, entry: CartItem) => total + entry.item.price * entry.quantity,
      0
    );
    return Math.round(sum * 100) / 100;
  }

  calculateTax(subtotal: number): number {
    return Math.round(subtotal * GST_RATE * 100) / 100;
  }

  private saveCart(list: CartItem[]): void {
    this.cartSubject.next(list);
    localStorage.setItem(CART_KEY, JSON.stringify(list));
  }

  private getStoredCart(): CartItem[] {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) {
      return [];
    }
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
    } catch {
      return [];
    }
  }
}
