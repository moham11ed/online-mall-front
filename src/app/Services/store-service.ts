import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Store {
  storeID: number;
  name: string;
  logoURL?: string;
  description?: string;
  createdAt?: string;
  ownerID?: string;
  ownerEmail?: string;
  primaryColor?: string;
  secondaryColor?: string; 
  keywords?: string[];
}

export interface StoreUpdateDto {
  name: string;
  description: string;
  logoURL: string;
  primaryColor: string;
  secondaryColor: string;
  keywords?: string[];
}

export interface LogoUploadResponse {
  logoUrl: string;
}

export interface Product {
  productID: number;
  name: string;
  imageURL: string;
  price: number;
  discount: number;
  description?: string;
  quantity?: number;
  createdAt?: string;
  store?: {
    storeID: number;
    name: string;
    logoURL: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class StoreService {
  private apiUrl = `${environment.apiUrl}/public`;
  private storesApiUrl = `${environment.apiUrl}/stores`;

  constructor(private http: HttpClient) { }

  private getHeaders() {
    const token = localStorage.getItem('token');
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  }

  private getMultipartHeaders() {
    const token = localStorage.getItem('token');
    return {
      'Authorization': `Bearer ${token}`
      // Don't set Content-Type for multipart/form-data
    };
  }

  // === PUBLIC METHODS (No Auth Required) ===
  getAllStores(): Observable<Store[]> {
    return this.http.get<Store[]>(`${this.apiUrl}/stores`);
  }

  getStoreById(storeId: number): Observable<Store> {
    return this.http.get<Store>(`${this.storesApiUrl}/${storeId}`);
  }

  searchStoresByKeyword(keyword: string): Observable<Store[]> {
    return this.http.get<Store[]>(`${this.storesApiUrl}/search-by-keyword`, {
      params: { keyword }
    });
  }

  getStoreProducts(storeId: number): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/store/${storeId}/products`);
  }

  getProductDetails(productId: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/product/${productId}`);
  }

  // === VENDOR METHODS (Auth Required) ===
  updateStore(storeId: number, storeData: StoreUpdateDto): Observable<any> {
    return this.http.put(`${this.storesApiUrl}/${storeId}`, storeData, { 
      headers: this.getHeaders() 
    });
  }

  uploadStoreLogo(file: File): Observable<LogoUploadResponse> {
    const formData = new FormData();
    formData.append('File', file); // Capital F to match backend DTO
    
    return this.http.post<LogoUploadResponse>(`${this.storesApiUrl}/upload-logo`, formData, {
      headers: this.getMultipartHeaders()
    });
  }

  createStore(storeData: StoreUpdateDto): Observable<any> {
    return this.http.post(`${this.storesApiUrl}`, storeData, { 
      headers: this.getHeaders() 
    });
  }

  deleteStore(storeId: number): Observable<any> {
    return this.http.delete(`${this.storesApiUrl}/${storeId}`, { 
      headers: this.getHeaders() 
    });
  }
}