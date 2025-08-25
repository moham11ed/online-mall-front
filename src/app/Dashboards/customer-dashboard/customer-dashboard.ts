import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CustomerService } from '../../Services/customer-service';
import { 
  OrderResponse,
  ReviewDto,
  ReviewResponse,
  ProductRating
} from '../../types/customer.types';

@Component({
  selector: 'app-customer-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './customer-dashboard.html',
  styleUrl: './customer-dashboard.css'
})
export class CustomerDashboard implements OnInit {
  activeTab: string = 'orders';
  
  // Data properties
  myOrders: OrderResponse[] = [];
  selectedOrderReviews: ReviewResponse[] = [];
  
  // Loading states
  loading = false;
  
  // Form data
  reviewForm: ReviewDto = {
    productID: 0,
    rating: 5,
    comment: ''
  };

  editingReviewId: number | null = null;
  isEditingReview = false;

  constructor(private customerService: CustomerService) {}

  ngOnInit() {
    this.loadMyOrders();
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
    
    switch(tab) {
      case 'orders':
        this.loadMyOrders();
        break;
      case 'reviews':
        // Reviews are loaded per product when needed
        break;
    }
  }

  // === ORDER METHODS ===
  loadMyOrders() {
    this.loading = true;
    this.customerService.getMyOrders().subscribe({
      next: (data) => {
        this.myOrders = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading orders:', error);
        this.loading = false;
      }
    });
  }

  // === REVIEW METHODS ===
  startReview(productId: number, productName: string) {
    this.reviewForm = {
      productID: productId,
      rating: 5,
      comment: ''
    };
    this.isEditingReview = false;
    this.editingReviewId = null;
  }

  addReview() {
    if (!this.reviewForm.comment.trim()) {
      alert('Please write a comment for your review');
      return;
    }

    this.customerService.addReview(this.reviewForm).subscribe({
      next: () => {
        alert('Review added successfully');
        this.resetReviewForm();
      },
      error: (error) => {
        console.error('Error adding review:', error);
        alert('Error adding review. You may have already reviewed this product or not purchased it.');
      }
    });
  }

  editReview(review: ReviewResponse) {
    this.isEditingReview = true;
    this.editingReviewId = review.reviewID;
    this.reviewForm = {
      productID: review.productID,
      rating: review.rating,
      comment: review.comment
    };
  }

  updateReview() {
    if (!this.editingReviewId) return;

    this.customerService.updateReview(this.editingReviewId, this.reviewForm).subscribe({
      next: () => {
        alert('Review updated successfully');
        this.resetReviewForm();
        this.loadProductReviews(this.reviewForm.productID);
      },
      error: (error) => {
        console.error('Error updating review:', error);
        alert('Error updating review');
      }
    });
  }

  deleteReview(reviewId: number, productId: number) {
    if (confirm('Are you sure you want to delete this review?')) {
      this.customerService.deleteReview(reviewId).subscribe({
        next: () => {
          alert('Review deleted successfully');
          this.loadProductReviews(productId);
        },
        error: (error) => {
          console.error('Error deleting review:', error);
          alert('Error deleting review');
        }
      });
    }
  }

  loadProductReviews(productId: number) {
    this.customerService.getReviewsByProduct(productId).subscribe({
      next: (data) => {
        this.selectedOrderReviews = data;
      },
      error: (error) => {
        console.error('Error loading product reviews:', error);
      }
    });
  }

  resetReviewForm() {
    this.reviewForm = {
      productID: 0,
      rating: 5,
      comment: ''
    };
    this.isEditingReview = false;
    this.editingReviewId = null;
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

  getOrderStatusClass(status: string): string {
    switch(status.toLowerCase()) {
      case 'pending': return 'status-pending';
      case 'processing': return 'status-processing';
      case 'shipped': return 'status-shipped';
      case 'delivered': return 'status-delivered';
      case 'cancelled': return 'status-cancelled';
      default: return 'status-unknown';
    }
  }

  getStarArray(rating: number): boolean[] {
    return Array(5).fill(false).map((_, i) => i < rating);
  }

  setRating(rating: number) {
    this.reviewForm.rating = rating;
  }

  canReviewProduct(order: OrderResponse): boolean {
    // Can only review products from delivered orders
    return order.status.toLowerCase() === 'delivered';
  }

  getTotalOrderAmount(order: OrderResponse): number {
    return order.orderItems.reduce((total, item) => total + (item.priceAtTime * item.quantity), 0);
  }
}
