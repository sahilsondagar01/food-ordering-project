import { Component, OnInit } from '@angular/core';



@Component({

  selector: 'app-order-history',

  templateUrl: './order-history.component.html',

  styleUrls: ['./order-history.component.css']

})

export class OrderHistoryComponent implements OnInit {

  orders: any[] = [];



  ngOnInit(): void {

    this.loadOrders();

  }



  loadOrders() {

    const data = localStorage.getItem('orders');

    this.orders = data ? JSON.parse(data) : [];

  }



  getProgressWidth(status: string): string {

    const s = status.toLowerCase();

    if (s === 'pending') return '0%';

    if (s === 'preparing') return '33%';

    if (s === 'out for delivery') return '66%';

    if (s === 'delivered') return '100%';

    return '0%';

  }



  isStepActive(currentStatus: string, stepName: string): boolean {

    const statusOrder = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered'];

    return statusOrder.indexOf(currentStatus) >= statusOrder.indexOf(stepName);

  }





  updateStatus(orderId: string, newStatus: string) {

  let orders = JSON.parse(localStorage.getItem('orders') || '[]');

  orders = orders.map((o: any) => {

    if (o.orderId === orderId) {

      o.status = newStatus;

    }

    return o;

  });

  localStorage.setItem('orders', JSON.stringify(orders));

  alert("Status updated to " + newStatus);

}

}