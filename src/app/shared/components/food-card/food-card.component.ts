import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CARD_COLORS, CURRENCY_CODE } from 'src/app/core/constants/app.constants';
import { FoodItem } from 'src/app/core/models/food-item.model';

@Component({
  selector: 'app-food-card',
  templateUrl: './food-card.component.html',
  styleUrls: ['./food-card.component.scss'],
})
export class FoodCardComponent {
  @Input() item!: FoodItem;
  @Input() colorIndex: number = 0;
  @Input() lazy: boolean = true;

  @Output() emitCardClick: EventEmitter<FoodItem> = new EventEmitter<FoodItem>();
  @Output() emitAddClick: EventEmitter<FoodItem> = new EventEmitter<FoodItem>();

  currencyCode: string = CURRENCY_CODE;

  get colorClass(): string {
    const color = CARD_COLORS[this.colorIndex % CARD_COLORS.length];
    return `pastel-card--${color}`;
  }

  openCard(): void {
    this.emitCardClick.emit(this.item);
  }

  clickedAdd(event: Event): void {
    event.stopPropagation();
    this.emitAddClick.emit(this.item);
  }
}
