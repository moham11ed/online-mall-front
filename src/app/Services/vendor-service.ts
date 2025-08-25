import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { 
  Product, 
  ProductDto, 
  ProductResponse, 
  Store, 
  StoreDto,
  Offer,
  OfferDto,
  VendorOrder,
  ProductImageUpload,
  UploadResponse
} from '../types/vendor.types';

@Injectable({
  providedIn: 'root'
})
export class VendorService {
  private apiUrl = `${environment.apiUrl}/vendor`;

  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  private getMultipartHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
      // Don't set Content-Type for multipart/form-data - let the browser set it
    });
  }

  // === STORE METHODS ===
  getMyStore(): Observable<Store> {
    return this.http.get<Store>(`${this.apiUrl}/my-store`, { headers: this.getHeaders() });
  }

  // === PRODUCT METHODS ===
  getMyProducts(): Observable<ProductResponse[]> {
    return this.http.get<ProductResponse[]>(`${this.apiUrl}/products`, { headers: this.getHeaders() });
  }

  getProductById(id: number): Observable<ProductResponse> {
    return this.http.get<ProductResponse>(`${this.apiUrl}/products/${id}`, { headers: this.getHeaders() });
  }

  createProduct(dto: ProductDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/products`, dto, { headers: this.getHeaders() });
  }

  updateProduct(id: number, dto: ProductDto): Observable<any> {
    return this.http.put(`${this.apiUrl}/products/${id}`, dto, { headers: this.getHeaders() });
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/products/${id}`, { headers: this.getHeaders() });
  }

  uploadProductImage(file: File): Observable<UploadResponse> {
    const formData = new FormData();
    formData.append('File', file); // تغيير 'file' إلى 'File' ليطابق الباك إند
    
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
      // لا نضع Content-Type هنا لأن المتصفح سيضعه تلقائياً مع boundary
    });
    
    return this.http.post<UploadResponse>(`${this.apiUrl}/products/upload-image`, formData, { 
      headers: headers 
    });
  }

  // === ORDER METHODS ===
  getMyOrders(): Observable<VendorOrder[]> {
    return this.http.get<VendorOrder[]>(`${this.apiUrl}/orders`, { headers: this.getHeaders() });
  }

  updateOrderStatus(orderId: number, newStatus: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/orders/${orderId}/status`, JSON.stringify(newStatus), { 
      headers: this.getHeaders() 
    });
  }

  // === OFFER METHODS ===
  addOffer(dto: OfferDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/offers`, dto, { headers: this.getHeaders() });
  }

  deleteOffer(offerId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/offers/${offerId}`, { headers: this.getHeaders() });
  }

  // === STRIPE METHODS ===
  createStripeAccount(vendorId: number): Observable<{ url: string }> {
    return this.http.post<{ url: string }>(`${this.apiUrl}/stripe-account/${vendorId}`, {}, { 
      headers: this.getHeaders() 
    });
  }
}