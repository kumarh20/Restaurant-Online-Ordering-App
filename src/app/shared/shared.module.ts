import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { ToastModule } from 'primeng/toast';
import { BadgeModule } from 'primeng/badge';
import { TagModule } from 'primeng/tag';
import { SelectButtonModule } from 'primeng/selectbutton';
import { RadioButtonModule } from 'primeng/radiobutton';
import { DividerModule } from 'primeng/divider';
import { ImageModule } from 'primeng/image';
import { BottomNavComponent } from './components/bottom-nav/bottom-nav.component';
import { FoodCardComponent } from './components/food-card/food-card.component';
import { QuantityStepperComponent } from './components/quantity-stepper/quantity-stepper.component';
import { EmptyStateComponent } from './components/empty-state/empty-state.component';
import { ItemDetailComponent } from './components/item-detail/item-detail.component';

const SHARED_COMPONENTS = [
  BottomNavComponent,
  FoodCardComponent,
  QuantityStepperComponent,
  EmptyStateComponent,
  ItemDetailComponent,
];

const PRIMENG_MODULES = [
  ButtonModule,
  InputTextModule,
  DialogModule,
  ToastModule,
  BadgeModule,
  TagModule,
  SelectButtonModule,
  RadioButtonModule,
  DividerModule,
  ImageModule,
];

@NgModule({
  declarations: [...SHARED_COMPONENTS],
  imports: [CommonModule, RouterModule, ...PRIMENG_MODULES],
  exports: [CommonModule, ...SHARED_COMPONENTS, ...PRIMENG_MODULES],
})
export class SharedModule {}
