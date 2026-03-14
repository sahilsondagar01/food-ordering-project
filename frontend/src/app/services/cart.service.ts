import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Food } from './food.service';

export interface CartItem {
  food: Food;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartItems: CartItem[] = [];
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  public cart$ = this.cartSubject.asObservable();

  addToCart(food: Food): void {
    const existing = this.cartItems.find(item => item.food._id === food._id);
    if (existing) {
      existing.quantity++;
    } else {
      this.cartItems.push({ food, quantity: 1 });
    }
    this.cartSubject.next([...this.cartItems]);
  }

  removeFromCart(foodId: string): void {
    this.cartItems = this.cartItems.filter(item => item.food._id !== foodId);
    this.cartSubject.next([...this.cartItems]);
  }

  increaseQuantity(foodId: string): void {
    const item = this.cartItems.find(i => i.food._id === foodId);
    if (item) { item.quantity++; this.cartSubject.next([...this.cartItems]); }
  }

  decreaseQuantity(foodId: string): void {
    const item = this.cartItems.find(i => i.food._id === foodId);
    if (item) {
      item.quantity > 1 ? item.quantity-- : this.removeFromCart(foodId);
      this.cartSubject.next([...this.cartItems]);
    }
  }

  clearCart(): void {
    this.cartItems = [];
    this.cartSubject.next([]);
  }

  getTotal(): number {
    return this.cartItems.reduce((sum, item) => sum + item.food.price * item.quantity, 0);
  }

  getItemCount(): number {
    return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }

  getItems(): CartItem[] {
    return this.cartItems;
  }
}
