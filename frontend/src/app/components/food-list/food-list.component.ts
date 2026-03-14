import { Component, OnInit } from '@angular/core';
import { FoodService, Food } from '../../services/food.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-food-list',
  templateUrl: './food-list.component.html',
  styleUrls: ['./food-list.component.css']
})
export class FoodListComponent implements OnInit {
  foods: Food[] = [];
  isLoading = true;
  searchQuery = '';
  selectedCategory = '';
  addedToCart: { [key: string]: boolean } = {};

  categories = ['All', 'Pizza', 'Burger', 'Biryani', 'Chinese', 'South Indian', 'Desserts', 'Drinks', 'Other'];

  constructor(private foodService: FoodService, private cartService: CartService) {}

  ngOnInit(): void { this.loadFoods(); }

  loadFoods(): void {
    this.isLoading = true;
    this.foodService.getAllFoods(this.selectedCategory, this.searchQuery).subscribe({
      next: (res) => { this.foods = res.foods; this.isLoading = false; },
      error: () => { this.isLoading = false; }
    });
  }

  onSearch(): void { clearTimeout(this._searchTimer); this._searchTimer = setTimeout(() => this.loadFoods(), 400); }
  private _searchTimer: any;

  onCategoryChange(category: string): void { this.selectedCategory = category; this.loadFoods(); }

  addToCart(food: Food): void {
    this.cartService.addToCart(food);
    this.addedToCart[food._id] = true;
    setTimeout(() => { this.addedToCart[food._id] = false; }, 1500);
  }
}
