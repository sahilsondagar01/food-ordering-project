import { Component, OnInit } from '@angular/core';
import { CartService, CartItem } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  items: CartItem[] = [];
  total: number = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(cartItems => {
      this.items = cartItems;
      this.total = this.cartService.getTotal();
    });
  }

  increase(foodId: string): void { 
    this.cartService.increaseQuantity(foodId); 
  }
  
  decrease(foodId: string): void { 
    this.cartService.decreaseQuantity(foodId); 
  }
  
  remove(foodId: string): void { 
    this.cartService.removeFromCart(foodId); 
  }

  clearCart(): void {
    if(confirm('Are you sure you want to clear your cart?')) {
      this.cartService.clearCart();
    }
  }
}