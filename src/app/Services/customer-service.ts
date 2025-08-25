import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { 
  OrderDto,
  OrderResponse,
  Review,
  ReviewDto,
  ReviewResponse,
  ProductRating
} from '../types/customer.types';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private apiUrl = `${environment.apiUrl}/customer`;

  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  // === ORDER METHODS ===
  getMyOrders(): Observable<OrderResponse[]> {
    return this.http.get<OrderResponse[]>(`${this.apiUrl}/my-orders`, { headers: this.getHeaders() });
  }

  placeOrder(orderDto: OrderDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/place-order`, orderDto, { headers: this.getHeaders() });
  }

  // === REVIEW METHODS ===
  addReview(reviewDto: ReviewDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/add-review`, reviewDto, { headers: this.getHeaders() });
  }

  updateReview(reviewId: number, dto: ReviewDto): Observable<any> {
    return this.http.put(`${this.apiUrl}/update-review/${reviewId}`, dto, { headers: this.getHeaders() });
  }

  deleteReview(reviewId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete-review/${reviewId}`, { headers: this.getHeaders() });
  }

  getReviewsByProduct(productId: number): Observable<ReviewResponse[]> {
    return this.http.get<ReviewResponse[]>(`${this.apiUrl}/product-reviews/${productId}`);
  }

  getAverageRating(productId: number): Observable<ProductRating> {
    return this.http.get<ProductRating>(`${this.apiUrl}/product-rating/${productId}`);
  }
}
