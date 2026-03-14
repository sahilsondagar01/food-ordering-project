import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService, CartItem } from '../../services/cart.service';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {
  cardName = '';
  cardNumber = '';
  cardExpiry = '';
  cardCVV = '';

  total = 0;
  cartItems: CartItem[] = [];

  constructor(private cartService: CartService, private router: Router) {}

  ngOnInit(): void {
    this.total = this.cartService.getTotal();
    this.cartItems = this.cartService.getItems();

    if (this.total === 0) {
      const lastOrder = JSON.parse(localStorage.getItem('lastOrder') || '{}');
      this.total = lastOrder.totalAmount || 0;
      this.cartItems = lastOrder.items || [];
    }
  }

  payNow() {
    if (!this.cardName || !this.cardNumber || !this.cardExpiry || !this.cardCVV) {
      alert('Please fill all card details!');
      return;
    }

    const cleanCardNo = this.cardNumber.replace(/\s/g, '');
    if (cleanCardNo.length !== 16 || isNaN(Number(cleanCardNo))) {
      alert('Card number must be exactly 16 digits!');
      return;
    }

    const expiryParts = this.cardExpiry.split('/');
    if (expiryParts.length !== 2 || isNaN(+expiryParts[1]) || +expiryParts[1] < 26 || +expiryParts[1] > 31) {
      alert('Invalid expiry date!');
      return;
    }

    const finalOrder = {
      orderId: Math.random().toString(36).substring(2, 9).toUpperCase(),
      date: new Date(),
      total: this.total,
      status: 'Paid',
      items: this.cartItems
    };

    const history = JSON.parse(localStorage.getItem('orders') || '[]');
    history.unshift(finalOrder);
    localStorage.setItem('orders', JSON.stringify(history));

    alert('✅ Payment Successful!');
    this.cartService.clearCart();
    this.router.navigate(['/order-history']);
  }
}