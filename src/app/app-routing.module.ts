import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CartNotEmptyGuard } from './core/guards/cart-not-empty.guard';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadChildren: () =>
      import('./features/home/home.module').then((m) => m.HomeModule),
  },
  {
    path: 'menu',
    loadChildren: () =>
      import('./features/menu/menu.module').then((m) => m.MenuModule),
  },
  {
    path: 'cart',
    loadChildren: () =>
      import('./features/cart/cart.module').then((m) => m.CartModule),
  },
  {
    path: 'checkout',
    canActivate: [CartNotEmptyGuard],
    loadChildren: () =>
      import('./features/checkout/checkout.module').then(
        (m) => m.CheckoutModule
      ),
  },
  {
    path: 'order-confirmation/:id',
    loadChildren: () =>
      import('./features/order-confirmation/order-confirmation.module').then(
        (m) => m.OrderConfirmationModule
      ),
  },
  { path: '**', redirectTo: 'home' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
