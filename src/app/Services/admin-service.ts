import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { 
  User, 
  UpdateUserRoleDto, 
  Vendor, 
  VendorActionRequest, 
  Store, 
  StoreDto, 
  OrderResponse, 
  AdminOrderGroupedBySeller,
  Product,
  DailySales,
  TopProduct,
  CommissionByStore
} from '../types/admin.types';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = `${environment.apiUrl}/admin`;

  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  // === STORE MANAGEMENT ===
  getAllStores(): Observable<Store[]> {
    return this.http.get<Store[]>(`${this.apiUrl}/stores/all`, { headers: this.getHeaders() });
  }

  deleteStore(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/stores/${id}`, { headers: this.getHeaders() });
  }

  updateStore(id: number, storeDto: StoreDto): Observable<any> {
    return this.http.put(`${this.apiUrl}/stores/${id}`, storeDto, { headers: this.getHeaders() });
  }

  // === USER MANAGEMENT ===
  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/users/all`, { headers: this.getHeaders() });
  }

  getUserById(id: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/users/${id}`, { headers: this.getHeaders() });
  }

  updateUserRole(dto: UpdateUserRoleDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/users/update-role`, dto, { headers: this.getHeaders() });
  }

  deleteUser(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/users/${id}`, { headers: this.getHeaders() });
  }

  toggleUserActivation(userId: string, isActive: boolean): Observable<any> {
    return this.http.post(`${this.apiUrl}/users/toggle-activation?userId=${userId}&isActive=${isActive}`, 
      {}, { headers: this.getHeaders() });
  }

  // === VENDOR MANAGEMENT ===
  getVendors(): Observable<Vendor[]> {
    return this.http.get<Vendor[]>(`${this.apiUrl}/vendors`, { headers: this.getHeaders() });
  }

  performVendorAction(request: VendorActionRequest): Observable<Vendor> {
    return this.http.post<Vendor>(`${this.apiUrl}/vendors/action`, request, { headers: this.getHeaders() });
  }

  // === ORDER MANAGEMENT ===
  getAllOrders(): Observable<OrderResponse[]> {
    return this.http.get<OrderResponse[]>(`${this.apiUrl}/orders/all`, { headers: this.getHeaders() });
  }

  getOrderById(id: number): Observable<OrderResponse> {
    return this.http.get<OrderResponse>(`${this.apiUrl}/orders/${id}`, { headers: this.getHeaders() });
  }

  updateOrderStatus(id: number, newStatus: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/orders/${id}/status`, JSON.stringify(newStatus), { headers: this.getHeaders() });
  }

  deleteOrder(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/orders/${id}`, { headers: this.getHeaders() });
  }

  getOrderGroupedBySeller(id: number): Observable<AdminOrderGroupedBySeller[]> {
    return this.http.get<AdminOrderGroupedBySeller[]>(`${this.apiUrl}/orders/${id}/grouped`, { headers: this.getHeaders() });
  }

  // === PRODUCT MANAGEMENT ===
  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/products/all`, { headers: this.getHeaders() });
  }

  // === REPORTS & ANALYTICS ===
  getCommissionByStore(): Observable<CommissionByStore[]> {
    return this.http.get<CommissionByStore[]>(`${this.apiUrl}/reports/commissions/by-store`, { headers: this.getHeaders() });
  }

  getDailySales(): Observable<DailySales[]> {
    return this.http.get<DailySales[]>(`${this.apiUrl}/reports/daily-sales`, { headers: this.getHeaders() });
  }

  getTopSellingProducts(): Observable<TopProduct[]> {
    return this.http.get<TopProduct[]>(`${this.apiUrl}/reports/top-products`, { headers: this.getHeaders() });
  }

  // === NOTIFICATIONS ===
  sendNotification(message: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/notifications/send?message=${encodeURIComponent(message)}`, 
      {}, { headers: this.getHeaders() });
  }
}
