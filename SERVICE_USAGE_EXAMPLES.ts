import { Component, OnInit } from '@angular/core';
import { AdminService } from '../Services/admin-service';
import { VendorService } from '../Services/vendor-service';
import { CustomerService } from '../Services/customer-service';

// مثال على كيفية استخدام AdminService
@Component({
  selector: 'app-admin-example',
  template: `
    <div>
      <h2>Admin Service Example</h2>
      <button (click)="loadUsers()">Load Users</button>
      <button (click)="loadVendors()">Load Vendors</button>
      <button (click)="loadReports()">Load Reports</button>
    </div>
  `
})
export class AdminExampleComponent implements OnInit {
  
  constructor(private adminService: AdminService) {}

  ngOnInit() {
    // تحميل البيانات عند تهيئة المكون
    this.loadUsers();
  }

  loadUsers() {
    this.adminService.getAllUsers().subscribe({
      next: (users) => {
        console.log('Users loaded:', users);
        // معالجة البيانات
      },
      error: (error) => {
        console.error('Error loading users:', error);
        // معالجة الأخطاء
      }
    });
  }

  loadVendors() {
    this.adminService.getVendors().subscribe({
      next: (vendors) => {
        console.log('Vendors loaded:', vendors);
      },
      error: (error) => {
        console.error('Error loading vendors:', error);
      }
    });
  }

  loadReports() {
    // تحميل عدة تقارير
    this.adminService.getDailySales().subscribe({
      next: (sales) => console.log('Daily sales:', sales),
      error: (error) => console.error('Error loading daily sales:', error)
    });

    this.adminService.getTopSellingProducts().subscribe({
      next: (products) => console.log('Top products:', products),
      error: (error) => console.error('Error loading top products:', error)
    });
  }

  updateUserRole(userId: string, newRole: string) {
    const dto = { userId, newRole };
    this.adminService.updateUserRole(dto).subscribe({
      next: (response) => {
        console.log('User role updated:', response);
        // إعادة تحميل المستخدمين
        this.loadUsers();
      },
      error: (error) => {
        console.error('Error updating user role:', error);
      }
    });
  }

  deleteUser(userId: string) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.adminService.deleteUser(userId).subscribe({
        next: () => {
          console.log('User deleted successfully');
          this.loadUsers();
        },
        error: (error) => {
          console.error('Error deleting user:', error);
        }
      });
    }
  }
}

// مثال على كيفية استخدام VendorService
@Component({
  selector: 'app-vendor-example',
  template: `
    <div>
      <h2>Vendor Service Example</h2>
      <button (click)="loadMyStore()">Load My Store</button>
      <button (click)="loadMyProducts()">Load My Products</button>
      <button (click)="loadMyOrders()">Load My Orders</button>
      
      <input type="file" (change)="onFileSelected($event)" accept="image/*">
      <button (click)="uploadImage()" [disabled]="!selectedFile">Upload Image</button>
    </div>
  `
})
export class VendorExampleComponent implements OnInit {
  selectedFile: File | null = null;

  constructor(private vendorService: VendorService) {}

  ngOnInit() {
    this.loadMyStore();
    this.loadMyProducts();
  }

  loadMyStore() {
    this.vendorService.getMyStore().subscribe({
      next: (store) => {
        console.log('My store:', store);
      },
      error: (error) => {
        console.error('Error loading store:', error);
      }
    });
  }

  loadMyProducts() {
    this.vendorService.getMyProducts().subscribe({
      next: (products) => {
        console.log('My products:', products);
      },
      error: (error) => {
        console.error('Error loading products:', error);
      }
    });
  }

  loadMyOrders() {
    this.vendorService.getMyOrders().subscribe({
      next: (orders) => {
        console.log('My orders:', orders);
      },
      error: (error) => {
        console.error('Error loading orders:', error);
      }
    });
  }

  createProduct() {
    const productDto = {
      name: 'New Product',
      description: 'Product description',
      price: 99.99,
      imageURL: 'https://example.com/image.jpg',
      quantity: 10,
      category: 'Electronics'
    };

    this.vendorService.createProduct(productDto).subscribe({
      next: (response) => {
        console.log('Product created:', response);
        this.loadMyProducts(); // إعادة تحميل المنتجات
      },
      error: (error) => {
        console.error('Error creating product:', error);
      }
    });
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  uploadImage() {
    if (!this.selectedFile) return;

    this.vendorService.uploadProductImage(this.selectedFile).subscribe({
      next: (response) => {
        console.log('Image uploaded:', response.imageUrl);
        // استخدام رابط الصورة في المنتج
      },
      error: (error) => {
        console.error('Error uploading image:', error);
      }
    });
  }

  updateOrderStatus(orderId: number, newStatus: string) {
    this.vendorService.updateOrderStatus(orderId, newStatus).subscribe({
      next: () => {
        console.log('Order status updated');
        this.loadMyOrders(); // إعادة تحميل الطلبات
      },
      error: (error) => {
        console.error('Error updating order status:', error);
      }
    });
  }

  addOffer() {
    const offerDto = {
      productID: 1,
      newPrice: 79.99,
      startDate: new Date(),
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // أسبوع من الآن
    };

    this.vendorService.addOffer(offerDto).subscribe({
      next: () => {
        console.log('Offer added successfully');
        this.loadMyProducts(); // إعادة تحميل المنتجات
      },
      error: (error) => {
        console.error('Error adding offer:', error);
      }
    });
  }
}

// مثال على كيفية استخدام CustomerService
@Component({
  selector: 'app-customer-example',
  template: `
    <div>
      <h2>Customer Service Example</h2>
      <button (click)="loadMyOrders()">Load My Orders</button>
      <button (click)="placeOrder()">Place Test Order</button>
      <button (click)="addReview()">Add Review</button>
    </div>
  `
})
export class CustomerExampleComponent implements OnInit {

  constructor(private customerService: CustomerService) {}

  ngOnInit() {
    this.loadMyOrders();
  }

  loadMyOrders() {
    this.customerService.getMyOrders().subscribe({
      next: (orders) => {
        console.log('My orders:', orders);
      },
      error: (error) => {
        console.error('Error loading orders:', error);
      }
    });
  }

  placeOrder() {
    const orderDto = {
      items: [
        {
          productID: 1,
          quantity: 2,
          priceAtTime: 99.99
        },
        {
          productID: 2,
          quantity: 1,
          priceAtTime: 149.99
        }
      ],
      totalAmount: 349.97,
      paymentMethod: 'Credit Card'
    };

    this.customerService.placeOrder(orderDto).subscribe({
      next: (response) => {
        console.log('Order placed:', response);
        this.loadMyOrders(); // إعادة تحميل الطلبات
      },
      error: (error) => {
        console.error('Error placing order:', error);
      }
    });
  }

  addReview() {
    const reviewDto = {
      productID: 1,
      rating: 5,
      comment: 'Excellent product! Highly recommended.'
    };

    this.customerService.addReview(reviewDto).subscribe({
      next: () => {
        console.log('Review added successfully');
      },
      error: (error) => {
        console.error('Error adding review:', error);
        // قد يكون المنتج غير مشترى أو تم تقييمه مسبقاً
      }
    });
  }

  loadProductReviews(productId: number) {
    this.customerService.getReviewsByProduct(productId).subscribe({
      next: (reviews) => {
        console.log('Product reviews:', reviews);
      },
      error: (error) => {
        console.error('Error loading reviews:', error);
      }
    });
  }

  getProductRating(productId: number) {
    this.customerService.getAverageRating(productId).subscribe({
      next: (rating) => {
        console.log('Product rating:', rating);
        // rating.averageRating, rating.totalReviews
      },
      error: (error) => {
        console.error('Error loading rating:', error);
      }
    });
  }

  updateReview(reviewId: number) {
    const updatedReview = {
      productID: 1,
      rating: 4,
      comment: 'Good product, updated review.'
    };

    this.customerService.updateReview(reviewId, updatedReview).subscribe({
      next: () => {
        console.log('Review updated successfully');
      },
      error: (error) => {
        console.error('Error updating review:', error);
      }
    });
  }

  deleteReview(reviewId: number) {
    if (confirm('Are you sure you want to delete this review?')) {
      this.customerService.deleteReview(reviewId).subscribe({
        next: () => {
          console.log('Review deleted successfully');
        },
        error: (error) => {
          console.error('Error deleting review:', error);
        }
      });
    }
  }
}

/*
الاستخدام في التطبيق الفعلي:

1. في AdminDashboard:
   - استخدم AdminService لجلب وإدارة المستخدمين والبائعين والمتاجر
   - عرض التقارير والإحصائيات
   - إرسال الإشعارات

2. في VendorDashboard:
   - استخدم VendorService لإدارة المتجر والمنتجات
   - معالجة الطلبات وتحديث حالاتها
   - إدارة العروض والخصومات

3. في CustomerDashboard:
   - استخدم CustomerService لعرض الطلبات
   - إدارة التقييمات والمراجعات

4. في Components العامة:
   - يمكن استخدام الخدمات حسب الحاجة
   - مثل عرض المنتجات أو إنشاء طلبات

نصائح مهمة:
- تأكد من وجود token صحيح في localStorage
- معالج الأخطاء بطريقة مناسبة للمستخدم
- استخدم loading states أثناء استدعاء البيانات
- اختبر جميع العمليات قبل النشر
*/
