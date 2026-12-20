import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { MAX_QUANTITY } from 'src/app/core/constants/app.constants';
import { Category } from 'src/app/core/models/category.model';
import { FoodItem } from 'src/app/core/models/food-item.model';
import { Restaurant } from 'src/app/core/models/restaurant.model';
import { CartService } from 'src/app/core/services/cart.service';
import { MenuService } from 'src/app/core/services/menu.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  restaurant$: Observable<Restaurant>;
  categories$: Observable<Category[]>;
  featuredItems$: Observable<FoodItem[]>;
  selectedItem: FoodItem | null = null;
  detailVisible: boolean = false;

  constructor(
    private _menuService: MenuService,
    private _cartService: CartService,
    private _messageService: MessageService,
    private _router: Router
  ) {
    this.restaurant$ = this._menuService.getRestaurant();
    this.categories$ = this._menuService.getCategories();
    this.featuredItems$ = this._menuService
      .getMenuItems()
      .pipe(map((list: FoodItem[]) => list.slice(0, 6)));
  }

  goToMenu(): void {
    this._router.navigate(['/menu']);
  }

  selectCategory(categoryId: string): void {
    this._router.navigate(['/menu'], { queryParams: { category: categoryId } });
  }

  openItem(item: FoodItem): void {
    this.selectedItem = item;
    this.detailVisible = true;
  }

  addItem(item: FoodItem): void {
    this.saveToCart(item, 1);
  }

  addFromDialog(data: { item: FoodItem; quantity: number }): void {
    const added = this.saveToCart(data.item, data.quantity);
    if (added) {
      this.detailVisible = false;
    }
  }

  private saveToCart(item: FoodItem, quantity: number): boolean {
    const added = this._cartService.addItem(item, quantity);
    if (added) {
      this._messageService.add({
        severity: 'success',
        summary: 'Added to cart',
        detail: item.name,
        life: 2000,
      });
    } else {
      this._messageService.add({
        severity: 'warn',
        summary: `Maximum ${MAX_QUANTITY} per item`,
        life: 2200,
      });
    }
    return added;
  }

  trackByCategory(_index: number, category: Category): string {
    return category.id;
  }

  trackByItem(_index: number, item: FoodItem): string {
    return item.id;
  }
}
