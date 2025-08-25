export interface Product {
  productID: number;
  name: string;
  description: string;
  price: number;
  imageURL: string;
  quantity: number;
  storeID: number;
  createdAt: Date;
  offers?: Offer[];
  store?: Store;
}

export interface ProductDto {
  name: string;
  description: string;
  price: number;
  imageURL: string;
  quantity: number;
  category: string;
}

export interface ProductResponse {
  productID: number;
  name: string;
  description: string;
  price: number;
  imageURL: string;
  quantity: number;
  storeID: number;
  createdAt: Date;
  offers?: Offer[];
  store?: Store;
}

export interface Store {
  storeID: number;
  name: string;
  description: string;
  logoURL: string;
  primaryColor: string;
  secondaryColor: string;
  ownerID: string;
  createdAt: Date;
  keywords?: string[];
}

export interface StoreDto {
  name: string;
  description: string;
  logoURL: string;
  primaryColor: string;
  secondaryColor: string;
  keywords?: string[];
}

export interface Offer {
  offerID: number;
  productID: number;
  newPrice: number;
  startDate: Date;
  endDate: Date;
}

export interface OfferDto {
  productID: number;
  newPrice: number;
  startDate: Date;
  endDate: Date;
}

export interface VendorOrder {
  orderID: number;
  orderDate: Date;
  status: string;
  totalAmount: number;
  paymentMethod: string;
  customer: string;
  items: VendorOrderItem[];
}

export interface VendorOrderItem {
  name: string;
  quantity: number;
  priceAtTime: number;
}

export interface ProductImageUpload {
  file: File;
}

export interface UploadResponse {
  imageUrl: string;
}
