import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule, CurrencyPipe, DatePipe, NgIf, NgForOf } from '@angular/common';
import { Product, Store, StoreService } from '../../Services/store-service';
import { CartService } from '../../Services/cart-service';

@Component({
  selector: 'app-onestore',
  imports: [CurrencyPipe, RouterLink, DatePipe,CommonModule],
  templateUrl: './onestore.html',
  styleUrl: './onestore.css'
})
export class  Onestore implements OnInit {
store!: Store;
  products: Product[] = [];
  loading = true;
  error: string | null = null;
  storeId!: number;
  activeTab: 'home' | 'about' | 'products' = 'home';
  addedProductId: number | null = null;
  currentSlideIndex = 0;

  constructor(
    private route: ActivatedRoute,
    private storeService: StoreService,
    private cartService: CartService
  ) {
    
  }

  ngOnInit(): void {
    this.storeId = Number(this.route.snapshot.paramMap.get('storeId'));
    this.loadStoreData();
  }

  loadStoreData(): void {
    // Load store info
    this.storeService.getStoreById(this.storeId).subscribe({
      next: (store) => {
        this.store = store;
      },
      error: (err) => {
        this.error = 'Failed to load store information.';
        console.error('Error loading store:', err);
      }
    });

    // Load store products
    this.storeService.getStoreProducts(this.storeId).subscribe({
      next: (products) => {
        // Ensure each product has the store property set
        this.products = products.map(product => ({
          ...product,
          store: {
            storeID: this.storeId,
            name: this.store?.name || '',
            logoURL: this.store?.logoURL || ''
          }
        }));
        this.loading = false;
        this.startSlideshow();
      },
      error: (err) => {
        this.error = 'Failed to load products.';
        this.loading = false;
        console.error('Error loading products:', err);
      }
    });
  }

  setActiveTab(tab: 'home' | 'about' | 'products'): void {
    this.activeTab = tab;
  }

  calculateDiscountedPrice(price: number, discount: number): number {
    return price - (price * discount / 100);
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.addedProductId = product.productID;
    setTimeout(() => {
      this.addedProductId = null;
    }, 2000);
  }

  // Slider functionality
  startSlideshow(): void {
    if (this.products.length > 1) {
      setInterval(() => {
        this.nextSlide();
      }, 4000);
    }
  }

  nextSlide(): void {
    if (this.products.length > 0) {
      this.currentSlideIndex = (this.currentSlideIndex + 1) % this.products.length;
    }
  }

  prevSlide(): void {
    if (this.products.length > 0) {
      this.currentSlideIndex = this.currentSlideIndex === 0 
        ? this.products.length - 1 
        : this.currentSlideIndex - 1;
    }
  }

  goToSlide(index: number): void {
    this.currentSlideIndex = index;
  }
}

