import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { Category } from '../models/category.model';
import { FoodItem } from '../models/food-item.model';
import { Restaurant } from '../models/restaurant.model';

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  private restaurant$?: Observable<Restaurant>;
  private categories$?: Observable<Category[]>;
  private menuItems$?: Observable<FoodItem[]>;

  constructor(private _http: HttpClient) {}

  getRestaurant(): Observable<Restaurant> {
    if (!this.restaurant$) {
      this.restaurant$ = this._http
        .get<Restaurant>('assets/data/restaurant.json')
        .pipe(shareReplay(1));
    }
    return this.restaurant$;
  }

  getCategories(): Observable<Category[]> {
    if (!this.categories$) {
      this.categories$ = this._http
        .get<Category[]>('assets/data/categories.json')
        .pipe(shareReplay(1));
    }
    return this.categories$;
  }

  getMenuItems(): Observable<FoodItem[]> {
    if (!this.menuItems$) {
      this.menuItems$ = this._http
        .get<FoodItem[]>('assets/data/menu-items.json')
        .pipe(shareReplay(1));
    }
    return this.menuItems$;
  }

  getItemById(id: string): Observable<FoodItem | undefined> {
    return this.getMenuItems().pipe(
      map((list: FoodItem[]) => list.find((item: FoodItem) => item.id === id))
    );
  }
}
