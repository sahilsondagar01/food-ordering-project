import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService, CartItem } from '../../services/cart.service';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.css']
})
export class OrderComponent implements OnInit {
  cartItems: CartItem[] = [];
  total: number = 0;

  // Form Variables for 2-way binding (ngModel)
  customerName: string = '';
  phone: string = '';
   address: string = '';

  // Error handling
  errorMessage: string = '';

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // કાર્ટનો ડેટા લાવો
    this.cartService.cart$.subscribe(items => {
      this.cartItems = items;
      this.total = this.cartService.getTotal();
    });
    
    // જો કાર્ટ ખાલી હોય તો યુઝરને પાછા કાર્ટ પેજ પર મોકલી દો
    if (this.cartItems.length === 0) {
      this.router.navigate(['/cart']);
    }
  }

  // Payment પેજ પર જવા માટેનું ફંક્શન
  goToPayment(): void {
    this.errorMessage = '';

    // ૧. પહેલા ચેક કરો કે યુઝરે બધી માહિતી ભરી છે કે નહિ
    if (!this.customerName.trim() || !this.phone.trim() || !this.address.trim()) {
      this.errorMessage = 'Please fill out all the delivery details before making payment!';
      return;
    }

    // ૨. (ઓપ્શનલ) તમે આ ડેટાને કોઈ સર્વિસમાં સેવ કરી શકો છો જેથી Payment પેજ પર એક્સેસ કરી શકાય.
    // અત્યારે આપણે સીધા Payment રાઉટ પર જઈએ છીએ:
    this.router.navigate(['/payment']);
  }

  // પાછા કાર્ટમાં જવા માટે
  goBackToCart(): void {
    this.router.navigate(['/cart']);
  }
}