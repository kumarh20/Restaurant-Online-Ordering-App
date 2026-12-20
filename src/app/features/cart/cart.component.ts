import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { combineLatest, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  CARD_COLORS,
  CURRENCY_CODE,
  MAX_QUANTITY,
} from 'src/app/core/constants/app.constants';
import { CartItem } from 'src/app/core/models/cart-item.model';
import { CartService } from 'src/app/core/services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss'],
})
export class CartComponent {
  items$: Observable<CartItem[]>;
  count$: Observable<number>;
  subtotal$: Observable<number>;
  tax$: Observable<number>;
  total$: Observable<number>;

  currencyCode: string = CURRENCY_CODE;
  maxQuantity: number = MAX_QUANTITY;

  constructor(private _cartService: CartService, private _router: Router) {
    this.items$ = this._cartService.items$;
    this.count$ = this._cartService.count$;
    this.subtotal$ = this._cartService.subtotal$;
    this.tax$ = this._cartService.tax$;
    this.total$ = combineLatest([this.subtotal$, this.tax$]).pipe(
      map(
        ([subtotal, tax]: [number, number]) =>
          Math.round((subtotal + tax) * 100) / 100
      )
    );
  }

  getCardColor(index: number): string {
    return `pastel-card--${CARD_COLORS[index % CARD_COLORS.length]}`;
  }

  updateQty(itemId: string, quantity: number): void {
    this._cartService.updateQuantity(itemId, quantity);
  }

  removeItem(itemId: string): void {
    this._cartService.removeItem(itemId);
  }

  goToCheckout(): void {
    this._router.navigate(['/checkout']);
  }

  browseMenu(): void {
    this._router.navigate(['/menu']);
  }

  trackByCartItem(_index: number, entry: CartItem): string {
    return entry.item.id;
  }
}
