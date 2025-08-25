import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../Services/admin-service';
import { 
  User, 
  UpdateUserRoleDto, 
  Vendor, 
  VendorActionRequest, 
  Store, 
  OrderResponse, 
  Product,
  DailySales,
  TopProduct,
  CommissionByStore
} from '../../types/admin.types';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard implements OnInit {
  activeTab: string = 'users';
  
  // Data properties
  users: User[] = [];
  vendors: Vendor[] = [];
  stores: Store[] = [];
  orders: OrderResponse[] = [];
  products: Product[] = [];
  dailySales: DailySales[] = [];
  topProducts: TopProduct[] = [];
  commissionsData: CommissionByStore[] = [];

  // Loading states
  loading = false;
  
  // Form data
  selectedUser: User | null = null;
  newRole: string = '';
  notificationMessage: string = '';

  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.loadUsers();
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
    
    switch(tab) {
      case 'users':
        this.loadUsers();
        break;
      case 'vendors':
        this.loadVendors();
        break;
      case 'stores':
        this.loadStores();
        break;
      case 'orders':
        this.loadOrders();
        break;
      case 'products':
        this.loadProducts();
        break;
      case 'reports':
        this.loadReports();
        break;
    }
  }

  // === USER MANAGEMENT ===
  loadUsers() {
    this.loading = true;
    this.adminService.getAllUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading users:', error);
        this.loading = false;
      }
    });
  }

  updateUserRole(userId: string, newRole: string) {
    const dto: UpdateUserRoleDto = { userId, newRole };
    this.adminService.updateUserRole(dto).subscribe({
      next: (response) => {
        alert('User role updated successfully');
        this.loadUsers();
      },
      error: (error) => {
        console.error('Error updating user role:', error);
        alert('Error updating user role');
      }
    });
  }

  deleteUser(userId: string) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.adminService.deleteUser(userId).subscribe({
        next: () => {
          alert('User deleted successfully');
          this.loadUsers();
        },
        error: (error) => {
          console.error('Error deleting user:', error);
          alert('Error deleting user');
        }
      });
    }
  }

  toggleUserActivation(userId: string, isActive: boolean) {
    this.adminService.toggleUserActivation(userId, isActive).subscribe({
      next: () => {
        alert(`User ${isActive ? 'activated' : 'deactivated'} successfully`);
        this.loadUsers();
      },
      error: (error) => {
        console.error('Error toggling user activation:', error);
        alert('Error updating user status');
      }
    });
  }

  // === VENDOR MANAGEMENT ===
  loadVendors() {
    this.loading = true;
    this.adminService.getVendors().subscribe({
      next: (data) => {
        this.vendors = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading vendors:', error);
        this.loading = false;
      }
    });
  }

  performVendorAction(vendorID: number, action: 'approve' | 'reject' | 'suspend') {
    const request: VendorActionRequest = { vendorID, action };
    this.adminService.performVendorAction(request).subscribe({
      next: () => {
        alert(`Vendor ${action}d successfully`);
        this.loadVendors();
      },
      error: (error) => {
        console.error('Error performing vendor action:', error);
        alert('Error performing action');
      }
    });
  }

  // === STORE MANAGEMENT ===
  loadStores() {
    this.loading = true;
    this.adminService.getAllStores().subscribe({
      next: (data) => {
        this.stores = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading stores:', error);
        this.loading = false;
      }
    });
  }

  deleteStore(storeId: number) {
    if (confirm('Are you sure you want to delete this store?')) {
      this.adminService.deleteStore(storeId).subscribe({
        next: () => {
          alert('Store deleted successfully');
          this.loadStores();
        },
        error: (error) => {
          console.error('Error deleting store:', error);
          alert('Error deleting store');
        }
      });
    }
  }

  // === ORDER MANAGEMENT ===
  loadOrders() {
    this.loading = true;
    this.adminService.getAllOrders().subscribe({
      next: (data) => {
        this.orders = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading orders:', error);
        this.loading = false;
      }
    });
  }

  updateOrderStatus(orderId: number, newStatus: string) {
    this.adminService.updateOrderStatus(orderId, newStatus).subscribe({
      next: () => {
        alert('Order status updated successfully');
        this.loadOrders();
      },
      error: (error) => {
        console.error('Error updating order status:', error);
        alert('Error updating order status');
      }
    });
  }

  deleteOrder(orderId: number) {
    if (confirm('Are you sure you want to delete this order?')) {
      this.adminService.deleteOrder(orderId).subscribe({
        next: () => {
          alert('Order deleted successfully');
          this.loadOrders();
        },
        error: (error) => {
          console.error('Error deleting order:', error);
          alert('Error deleting order');
        }
      });
    }
  }

  // === PRODUCT MANAGEMENT ===
  loadProducts() {
    this.loading = true;
    this.adminService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.loading = false;
      }
    });
  }

  // === REPORTS & ANALYTICS ===
  loadReports() {
    this.loading = true;
    
    // Load all reports data
    this.adminService.getDailySales().subscribe({
      next: (data) => this.dailySales = data,
      error: (error) => console.error('Error loading daily sales:', error)
    });

    this.adminService.getTopSellingProducts().subscribe({
      next: (data) => this.topProducts = data,
      error: (error) => console.error('Error loading top products:', error)
    });

    this.adminService.getCommissionByStore().subscribe({
      next: (data) => {
        this.commissionsData = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading commissions:', error);
        this.loading = false;
      }
    });
  }

  // === NOTIFICATIONS ===
  sendNotification() {
    if (!this.notificationMessage.trim()) {
      alert('Please enter a notification message');
      return;
    }

    this.adminService.sendNotification(this.notificationMessage).subscribe({
      next: (response) => {
        alert('Notification sent successfully');
        this.notificationMessage = '';
      },
      error: (error) => {
        console.error('Error sending notification:', error);
        alert('Error sending notification');
      }
    });
  }

  // === UTILITY METHODS ===
  formatDate(date: Date | string): string {
    return new Date(date).toLocaleDateString();
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }
}
