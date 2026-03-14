import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <app-navbar></app-navbar>
    <div class="main-content">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .main-content {
      min-height: calc(100vh - 60px);
      background-color: #f8f9fa;
    }
  `]
})
export class AppComponent {
  title = 'Food Ordering System';
}
