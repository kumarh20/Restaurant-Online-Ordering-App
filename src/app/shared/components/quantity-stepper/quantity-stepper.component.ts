import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MAX_QUANTITY } from 'src/app/core/constants/app.constants';

@Component({
  selector: 'app-quantity-stepper',
  templateUrl: './quantity-stepper.component.html',
  styleUrls: ['./quantity-stepper.component.scss'],
})
export class QuantityStepperComponent {
  @Input() value: number = 1;
  @Input() min: number = 1;
  @Input() max: number = MAX_QUANTITY;

  @Output() valueChange: EventEmitter<number> = new EventEmitter<number>();

  decreaseQty(): void {
    if (this.value > this.min) {
      this.valueChange.emit(this.value - 1);
    }
  }

  increaseQty(): void {
    if (this.value < this.max) {
      this.valueChange.emit(this.value + 1);
    }
  }
}
