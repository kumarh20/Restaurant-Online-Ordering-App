import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CURRENCY_CODE } from 'src/app/core/constants/app.constants';
import { CartItem } from 'src/app/core/models/cart-item.model';
import { Order } from 'src/app/core/models/order.model';
import { OrderService } from 'src/app/core/services/order.service';

@Component({
  selector: 'app-order-confirmation',
  templateUrl: './order-confirmation.component.html',
  styleUrls: ['./order-confirmation.component.scss'],
})
export class OrderConfirmationComponent implements OnInit {
  order: Order | null = null;
  currencyCode: string = CURRENCY_CODE;

  constructor(
    private _route: ActivatedRoute,
    private _router: Router,
    private _orderService: OrderService
  ) {}

  ngOnInit(): void {
    const id = this._route.snapshot.paramMap.get('id');
    if (!id) {
      this._router.navigate(['/home']);
      return;
    }

    const found = this._orderService.getOrderById(id);
    if (!found) {
      this._router.navigate(['/home']);
      return;
    }

    this.order = found;
  }

  get orderTypeLabel(): string {
    return this.order?.orderType === 'delivery' ? 'Delivery' : 'Pickup';
  }

  get paymentLabel(): string {
    return this.order?.paymentMethod === 'card' ? 'Card' : 'UPI';
  }

  goBackHome(): void {
    this._router.navigate(['/home']);
  }

  trackByCartItem(_index: number, entry: CartItem): string {
    return entry.item.id;
  }
}
