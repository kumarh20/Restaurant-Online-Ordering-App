import {
  Component,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  Output,
} from '@angular/core';
import {
  CURRENCY_CODE,
  MAX_QUANTITY,
} from 'src/app/core/constants/app.constants';
import { FoodItem } from 'src/app/core/models/food-item.model';

@Component({
  selector: 'app-item-detail',
  templateUrl: './item-detail.component.html',
  styleUrls: ['./item-detail.component.scss'],
})
export class ItemDetailComponent implements OnChanges {
  @Input() visible: boolean = false;
  @Input() item: FoodItem | null = null;

  @Output() visibleChange: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Output() itemAdded: EventEmitter<{ item: FoodItem; quantity: number }> = new EventEmitter<{
    item: FoodItem;
    quantity: number;
  }>();

  quantity: number = 1;
  maxQuantity: number = MAX_QUANTITY;
  currencyCode: string = CURRENCY_CODE;
  dialogPosition: 'bottom' | 'center' =
    window.innerWidth < 576 ? 'bottom' : 'center';

  ngOnChanges(): void {
    if (this.visible) {
      this.quantity = 1;
    }
  }

  @HostListener('window:resize')
  handleResize(): void {
    this.dialogPosition = window.innerWidth < 576 ? 'bottom' : 'center';
  }

  get lineTotal(): number {
    return this.item ? this.item.price * this.quantity : 0;
  }

  hideDialog(): void {
    this.visibleChange.emit(false);
  }

  qtyChanged(qty: number): void {
    this.quantity = qty;
  }

  addClicked(): void {
    if (!this.item) {
      return;
    }
    this.itemAdded.emit({ item: this.item, quantity: this.quantity });
  }
}
