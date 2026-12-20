import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MessageService } from 'primeng/api';
import { BehaviorSubject, combineLatest, Observable, Subject } from 'rxjs';
import { debounceTime, map, takeUntil } from 'rxjs/operators';
import { MAX_QUANTITY } from 'src/app/core/constants/app.constants';
import { Category } from 'src/app/core/models/category.model';
import { FoodItem } from 'src/app/core/models/food-item.model';
import { CartService } from 'src/app/core/services/cart.service';
import { MenuService } from 'src/app/core/services/menu.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
})
export class MenuComponent implements OnInit, OnDestroy {
  categories$: Observable<Category[]>;
  filteredItems$: Observable<FoodItem[]>;

  searchText: string = '';
  selectedCategory: string = 'all';
  selectedItem: FoodItem | null = null;
  detailVisible: boolean = false;

  private searchSubject = new BehaviorSubject<string>('');
  private categorySubject = new BehaviorSubject<string>('all');
  private destroy$ = new Subject<void>();

  constructor(
    private _menuService: MenuService,
    private _cartService: CartService,
    private _messageService: MessageService,
    private _route: ActivatedRoute
  ) {
    this.categories$ = this._menuService.getCategories();

    const debouncedSearch$ = this.searchSubject.pipe(debounceTime(300));

    this.filteredItems$ = combineLatest([
      this._menuService.getMenuItems(),
      this.categorySubject,
      debouncedSearch$,
    ]).pipe(
      map(([list, categoryId, search]: [FoodItem[], string, string]) => {
        const term = search.trim().toLowerCase();
        return list.filter((item: FoodItem) => {
          const matchesCategory =
            categoryId === 'all' || item.categoryId === categoryId;
          const matchesSearch =
            !term || item.name.toLowerCase().includes(term);
          return matchesCategory && matchesSearch;
        });
      })
    );
  }

  ngOnInit(): void {
    this._route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe((params) => {
        const category = params['category'];
        this.selectedCategory = category ? String(category) : 'all';
        this.categorySubject.next(this.selectedCategory);
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  searchChanged(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchText = input.value;
    this.searchSubject.next(this.searchText);
  }

  clearSearch(): void {
    this.searchText = '';
    this.searchSubject.next('');
  }

  selectCategory(categoryId: string): void {
    this.selectedCategory = categoryId;
    this.categorySubject.next(categoryId);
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
