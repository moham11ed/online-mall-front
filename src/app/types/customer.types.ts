export interface OrderDto {
  items: OrderItemDto[];
  totalAmount: number;
  paymentMethod: string;
}

export interface OrderItemDto {
  productID: number;
  quantity: number;
  priceAtTime: number;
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
  quantity: number;
  priceAtTime: number;
}

export interface Review {
  reviewID: number;
  productID: number;
  rating: number;
  comment: string;
  createdAt: Date;
  customerName: string;
}

export interface ReviewDto {
  productID: number;
  rating: number;
  comment: string;
}

export interface ReviewResponse {
  reviewID: number;
  productID: number;
  rating: number;
  comment: string;
  createdAt: Date;
  customerName: string;
}

export interface ProductRating {
  productId: number;
  averageRating: number;
  totalReviews: number;
}
