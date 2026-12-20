import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { CartService } from 'src/app/core/services/cart.service';

@Component({
  selector: 'app-bottom-nav',
  templateUrl: './bottom-nav.component.html',
  styleUrls: ['./bottom-nav.component.scss'],
})
export class BottomNavComponent {
  cartCount$: Observable<number>;

  constructor(private _cartService: CartService) {
    this.cartCount$ = this._cartService.count$;
  }
}
