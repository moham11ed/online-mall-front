export interface User {
  id: string;
  userName: string;
  email: string;
  phoneNumber: string;
  roles: string[];
}

export interface UpdateUserRoleDto {
  userId: string;
  newRole: string;
}

export interface Vendor {
  vendorID: number;
  email: string;
  businessName: string;
  businessType: string;
  businessDescription: string;
  businessLicense: string;
  contactNumber: string;
  isVerified: boolean;
  isActive: boolean;
  userID: string;
  createdAt: Date;
}

export interface VendorActionRequest {
  vendorID: number;
  action: 'approve' | 'reject' | 'suspend';
}

export interface Store {
  storeID: number;
  name: string;
  logoURL: string;
  description: string;
  primaryColor: string;
  secondaryColor: string;
  vendorID: number;
  createdAt: Date;
  owner?: User;
}

export interface StoreDto {
  name: string;
  logoURL: string;
  description: string;
  primaryColor: string;
  secondaryColor: string;
  vendorID: number;
}

export interface OrderResponse {
  orderID: number;
  orderDate: Date;
  totalAmount: number;
  status: string;
  paymentMethod: string;
  userID: string;
  orderItems: OrderItemResponse[];
}

export interface OrderItemResponse {
  productID: number;
  productName: string;
  productImageUrl: string;
  quantity: number;
  priceAtTime: number;
}

export interface AdminOrderGroupedBySeller {
  seller: Seller;
  products: AdminOrderProduct[];
}

export interface Seller {
  id: number;
  name: string;
  logo: string;
}

export interface AdminOrderProduct {
  id: number;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

export interface Product {
  productID: number;
  name: string;
  description: string;
  price: number;
  imageURL: string;
  quantity: number;
  storeID: number;
  createdAt: Date;
  store?: Store;
}

export interface DailySales {
  date: Date;
  totalSales: number;
}

export interface TopProduct {
  productID: number;
  productName: string;
  totalSold: number;
}

export interface CommissionByStore {
  storeID: number;
  storeName: string;
  totalSales: number;
  commissionAmount: number;
}
