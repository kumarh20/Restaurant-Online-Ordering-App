import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { CartService } from '../services/cart.service';

@Injectable({
  providedIn: 'root',
})
export class CartNotEmptyGuard implements CanActivate {
  constructor(private _cartService: CartService, private _router: Router) {}

  canActivate(): boolean | UrlTree {
    const items = this._cartService.getItemsSnapshot();
    if (items.length > 0) {
      return true;
    }
    return this._router.createUrlTree(['/cart']);
  }
}
