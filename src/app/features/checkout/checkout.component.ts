import { Component, OnDestroy, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import {
  CURRENCY_CODE,
  DELIVERY_FEE,
  EMAIL_PATTERN,
  NAME_PATTERN,
  PHONE_PATTERN,
  PINCODE_PATTERN,
} from 'src/app/core/constants/app.constants';
import { CartItem } from 'src/app/core/models/cart-item.model';
import { OrderType, PaymentMethod } from 'src/app/core/models/order.model';
import { CartService } from 'src/app/core/services/cart.service';
import { OrderService } from 'src/app/core/services/order.service';

interface SelectOption {
  label: string;
  value: OrderType;
}

function trimmedRequired(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const val = typeof control.value === 'string' ? control.value.trim() : '';
    return val.length > 0 ? null : { required: true };
  };
}

function trimmedMinLength(min: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const val = typeof control.value === 'string' ? control.value.trim() : '';
    if (!val) {
      return null;
    }
    return val.length >= min ? null : { minlength: true };
  };
}

function trimmedMaxLength(max: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const val = typeof control.value === 'string' ? control.value.trim() : '';
    if (!val) {
      return null;
    }
    return val.length <= max ? null : { maxlength: true };
  };
}

function trimmedPattern(pattern: RegExp): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const val = typeof control.value === 'string' ? control.value.trim() : '';
    if (!val) {
      return null;
    }
    return pattern.test(val) ? null : { pattern: true };
  };
}

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss'],
})
export class CheckoutComponent implements OnInit, OnDestroy {
  form: FormGroup;
  items: CartItem[] = [];
  subtotal: number = 0;
  tax: number = 0;
  currencyCode: string = CURRENCY_CODE;
  submitted: boolean = false;

  orderTypeOptions: SelectOption[] = [
    { label: 'Delivery', value: 'delivery' },
    { label: 'Pickup', value: 'pickup' },
  ];

  private lastOrderType: OrderType = 'delivery';
  private destroy$ = new Subject<void>();

  constructor(
    private _fb: FormBuilder,
    private _cartService: CartService,
    private _orderService: OrderService,
    private _messageService: MessageService,
    private _router: Router
  ) {
    this.form = this._fb.group({
      orderType: ['delivery', Validators.required],
      fullName: [
        '',
        [
          trimmedRequired(),
          trimmedMinLength(2),
          trimmedMaxLength(50),
          trimmedPattern(NAME_PATTERN),
        ],
      ],
      phone: ['', [trimmedRequired(), trimmedPattern(PHONE_PATTERN)]],
      email: ['', [trimmedRequired(), trimmedPattern(EMAIL_PATTERN)]],
      addressLine: [''],
      city: [''],
      pincode: [''],
      paymentMethod: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this._cartService.items$
      .pipe(takeUntil(this.destroy$))
      .subscribe((list: CartItem[]) => {
        this.items = list;
        this.subtotal = this._cartService.calculateSubtotal(list);
        this.tax = this._cartService.calculateTax(this.subtotal);
      });

    this.setAddressRules('delivery');

    this.form
      .get('orderType')
      ?.valueChanges.pipe(takeUntil(this.destroy$))
      .subscribe((orderType: OrderType | null) => {
        if (!orderType) {
          this.form
            .get('orderType')
            ?.setValue(this.lastOrderType, { emitEvent: false });
          return;
        }
        this.lastOrderType = orderType;
        this.setAddressRules(orderType);
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  get isDelivery(): boolean {
    return this.form.get('orderType')?.value === 'delivery';
  }

  get deliveryFee(): number {
    return this.isDelivery ? DELIVERY_FEE : 0;
  }

  get total(): number {
    return Math.round((this.subtotal + this.tax + this.deliveryFee) * 100) / 100;
  }

  get formattedAddress(): string {
    const line1 = String(this.form.get('addressLine')?.value || '').trim();
    const city = String(this.form.get('city')?.value || '').trim();
    const pincode = String(this.form.get('pincode')?.value || '').trim();
    const parts = [line1, city, pincode].filter((p: string) => p.length > 0);
    return parts.join(', ');
  }

  showError(controlName: string): boolean {
    const control = this.form.get(controlName);
    if (!control) {
      return false;
    }
    return control.invalid && (control.touched || this.submitted);
  }

  getError(controlName: string, errorKey: string): boolean {
    const control = this.form.get(controlName);
    return !!control?.hasError(errorKey);
  }

  placeOrder(): void {
    this.submitted = true;
    this.form.markAllAsTouched();

    if (this.form.invalid || this.items.length === 0) {
      this._messageService.add({
        severity: 'error',
        summary: 'Please fill all required details',
        life: 2500,
      });
      return;
    }

    const orderType: OrderType = this.form.get('orderType')?.value;
    const paymentMethod: PaymentMethod = this.form.get('paymentMethod')?.value;

    const order = this._orderService.placeOrder({
      items: this.items,
      customer: {
        name: String(this.form.get('fullName')?.value).trim(),
        phone: String(this.form.get('phone')?.value).trim(),
        email: String(this.form.get('email')?.value).trim(),
      },
      orderType,
      address:
        orderType === 'delivery'
          ? {
              line1: String(this.form.get('addressLine')?.value).trim(),
              city: String(this.form.get('city')?.value).trim(),
              pincode: String(this.form.get('pincode')?.value).trim(),
            }
          : undefined,
      paymentMethod,
      subtotal: this.subtotal,
      tax: this.tax,
      deliveryFee: this.deliveryFee,
      total: this.total,
    });

    this._cartService.clearCart();
    this._router.navigate(['/order-confirmation', order.id]);
  }

  trackByCartItem(_index: number, entry: CartItem): string {
    return entry.item.id;
  }

  private setAddressRules(orderType: OrderType): void {
    const addressLine = this.form.get('addressLine');
    const city = this.form.get('city');
    const pincode = this.form.get('pincode');

    if (orderType === 'delivery') {
      addressLine?.setValidators([
        trimmedRequired(),
        trimmedMinLength(5),
        trimmedMaxLength(100),
      ]);
      city?.setValidators([
        trimmedRequired(),
        trimmedMinLength(2),
        trimmedMaxLength(50),
        trimmedPattern(NAME_PATTERN),
      ]);
      pincode?.setValidators([
        trimmedRequired(),
        trimmedPattern(PINCODE_PATTERN),
      ]);
    } else {
      addressLine?.clearValidators();
      city?.clearValidators();
      pincode?.clearValidators();
    }

    addressLine?.updateValueAndValidity();
    city?.updateValueAndValidity();
    pincode?.updateValueAndValidity();
  }
}
