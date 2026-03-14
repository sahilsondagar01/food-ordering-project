import { Component, OnInit, OnDestroy } from '@angular/core';
import { FoodService, Food } from '../../services/food.service';
import { AdminService } from '../../services/admin.service';

interface OrderItem {
  name: string;
  quantity: number;
}

interface Order {
  _id: string;
  user?: {
    name?: string;
    email?: string;
  };
  items: any[];
  totalAmount: number;
  paymentMethod: string;
  status: string;
  createdAt: string;
}

interface User {
  name: string;
  email: string;
  role: string;
  orderCount?: number;
  totalSpent?: number;
  createdAt: string;
}

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit, OnDestroy {
  activeTab = 'dashboard';
  today = new Date();
  private statsInterval: any;

  // Stats Data
  stats = {
    totalOrders: 0,
    pendingOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
    deliveredOrders: 0,
    cancelledOrders: 0
  };

  // Data Lists
  foods: Food[] = [];
  orders: Order[] = [];
  users: User[] = [];
  recentOrders: Order[] = [];

  // UI States
  isLoading = false;
  showFoodForm = false;
  isEditing = false;
  selectedFoodId = '';
  
  // Filters & Search
  orderFilter = 'All';
  searchUser = '';

  // Options
  categories = ['Pizza', 'Burger', 'Biryani', 'Chinese', 'South Indian', 'Desserts', 'Drinks', 'Other'];
  orderStatuses = ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];
  filterOptions = ['All', 'Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];

  // Food Form Model
  foodForm: Partial<Food> = {
    name: '',
    description: '',
    price: 0,
    category: 'Pizza',
    image: '',
    isAvailable: true
  };

  constructor(
    private foodService: FoodService,
    private adminService: AdminService
  ) {}

  ngOnInit(): void {
    this.loadDashboard();
    // દર 30 સેકન્ડે ડેટા ઓટો-રિફ્રેશ થશે
    this.statsInterval = setInterval(() => {
      this.loadDashboard();
      this.today = new Date();
    }, 30000);
  }

  ngOnDestroy(): void {
    if (this.statsInterval) clearInterval(this.statsInterval);
  }

  // ટેબ સ્વિચિંગ લોજિક
  setTab(tab: string): void {
    this.activeTab = tab;
    this.isLoading = true;
    if (tab === 'dashboard') this.loadDashboard();
    if (tab === 'foods') this.loadFoods();
    if (tab === 'orders') this.loadOrders();
    if (tab === 'users') this.loadUsers();
  }

  /* ================= DASHBOARD LOGIC ================= */
  loadDashboard(): void {
    this.adminService.getDashboardStats().subscribe({
      next: (res) => {
        this.stats = res.stats || this.stats;
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });

    this.adminService.getAllOrders().subscribe(res => {
      this.recentOrders = (res.orders || []).slice(0, 5);
    });
  }

  /* ================= FOOD MANAGEMENT ================= */
  loadFoods(): void {
    this.foodService.getAllFoods().subscribe({
      next: (res) => {
        this.foods = res.foods || [];
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  saveFood(): void {
    if (!this.foodForm.name || !this.foodForm.price) {
      alert("Please enter Name and Price!");
      return;
    }

    if (this.isEditing) {
      this.foodService.updateFood(this.selectedFoodId, this.foodForm).subscribe(() => {
        this.loadFoods();
        this.showFoodForm = false;
      });
    } else {
      this.foodService.addFood(this.foodForm).subscribe(() => {
        this.loadFoods();
        this.showFoodForm = false;
      });
    }
  }

  deleteFood(id: string): void {
    if (confirm('Are you sure you want to delete this item?')) {
      this.foodService.deleteFood(id).subscribe(() => this.loadFoods());
    }
  }

  openAddForm() { this.isEditing = false; this.foodForm = { category: 'Pizza', isAvailable: true }; this.showFoodForm = true; }
  openEditForm(food: Food) { this.isEditing = true; this.selectedFoodId = food._id!; this.foodForm = { ...food }; this.showFoodForm = true; }

  /* ================= ORDER MANAGEMENT ================= */
  loadOrders(): void {
    this.adminService.getAllOrders().subscribe({
      next: (res) => {
        this.orders = res.orders || [];
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  // MongoDB માં સ્ટેટસ અપડેટ કરવા માટે
  updateStatus(orderId: string, event: any): void {
    const status = event.target.value;
    this.adminService.updateOrderStatus(orderId, status).subscribe({
      next: () => {
        const order = this.orders.find(o => o._id === orderId);
        if (order) order.status = status;
        alert(`Order status updated to ${status}`);
      },
      error: () => alert("Failed to update status")
    });
  }

  // Advanced Filtering Logic
  get filteredOrders(): Order[] {
    return this.orders.filter(order => {
      const matchStatus = this.orderFilter === 'All' || order.status === this.orderFilter;
      const matchUser = !this.searchUser || 
        order.user?.name?.toLowerCase().includes(this.searchUser.toLowerCase()) ||
        order._id.toLowerCase().includes(this.searchUser.toLowerCase());
      return matchStatus && matchUser;
    }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  /* ================= USER MANAGEMENT ================= */
  loadUsers(): void {
    this.adminService.getAllUsers().subscribe({
      next: (res) => {
        this.users = res.users || [];
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  /* ================= UI HELPERS ================= */
  getStatusClass(status: string): string {
    const classes: any = {
      'Pending': 'badge-pending',
      'Confirmed': 'badge-confirmed',
      'Preparing': 'badge-preparing',
      'Out for Delivery': 'badge-delivery',
      'Delivered': 'badge-delivered',
      'Cancelled': 'badge-cancelled'
    };
    return classes[status] || 'badge-pending';
  }
}