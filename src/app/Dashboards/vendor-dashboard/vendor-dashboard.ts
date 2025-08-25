import { Component, OnInit } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VendorService } from '../../Services/vendor-service';
import { StoreService } from '../../Services/store-service';

import { 
  ProductDto, 
  ProductResponse, 
  Store,
  OfferDto,
  VendorOrder
} from '../../types/vendor.types';
import { StoreUpdateDto } from '../../Services/store-service';

@Component({
  selector: 'app-vendor-dashboard',
  imports: [CommonModule, FormsModule, NgIf],
  templateUrl: './vendor-dashboard.html',
  styleUrl: './vendor-dashboard.css'
})
export class VendorDashboard implements OnInit {
  activeTab: string = 'products';
  
  // Data properties
  myStore: Store | null = null;
  products: ProductResponse[] = [];
  orders: VendorOrder[] = [];

  // Loading states
  loading = false;
  uploadingImage = false; // إضافة حالة تحميل للصور
  uploadingLogo = false; // إضافة حالة تحميل للشعار
  
  // Form data
  productForm: ProductDto = {
    name: '',
    description: '',
    price: 0,
    imageURL: '',
    quantity: 0,
    category: ''
  };

  offerForm: OfferDto = {
    productID: 0,
    newPrice: 0,
    startDate: new Date(),
    endDate: new Date()
  };

  selectedFile: File | null = null;
  selectedLogoFile: File | null = null; // إضافة ملف الشعار
  isEditing = false;
  editingProductId: number | null = null;

  // Image options
  imageUploadMethod: 'upload' | 'url' = 'url';
  logoUploadMethod: 'upload' | 'url' = 'url';

  // Store editing
  storeEditForm: StoreUpdateDto = {
    name: '',
    description: '',
    logoURL: '',
    primaryColor: '',
    secondaryColor: '',
    keywords: []
  };
  isEditingStore = false;

  constructor(
    private vendorService: VendorService, 
    private storeService: StoreService
  ) {}

  ngOnInit() {
    this.loadMyStore();
    this.loadProducts();
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
    
    switch(tab) {
      case 'products':
        this.loadProducts();
        break;
      case 'orders':
        this.loadOrders();
        break;
      case 'store':
        this.loadMyStore();
        break;
    }
  }

  // === STORE METHODS ===
  loadMyStore() {
    this.loading = true;
    this.vendorService.getMyStore().subscribe({
      next: (data) => {
        this.myStore = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading store:', error);
        this.loading = false;
      }
    });
  }

  // === PRODUCT METHODS ===
  loadProducts() {
    this.loading = true;
    this.vendorService.getMyProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.loading = false;
      }
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      // تحقق من نوع الملف
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
      if (!allowedTypes.includes(file.type)) {
        alert('Please select a valid image file (JPEG, PNG, or GIF)');
        return;
      }
      
      // تحقق من حجم الملف (5MB حد أقصى)
      const maxSize = 5 * 1024 * 1024; // 5MB
      if (file.size > maxSize) {
        alert('File size must be less than 5MB');
        return;
      }
      
      this.selectedFile = file;
      console.log('File selected:', file.name, 'Size:', file.size, 'Type:', file.type);
    }
  }

  // تحديث دالة رفع صور المنتجات لاستخدام السيرفيس الجديد
  uploadImage() {
    if (!this.selectedFile) {
      alert('Please select an image first');
      return;
    }

    console.log('Uploading file:', this.selectedFile.name);
    this.uploadingImage = true;
    
    this.vendorService.uploadProductImage(this.selectedFile).subscribe({
      next: (response) => {
        console.log('Upload response:', response);
        this.productForm.imageURL = (response as any).imageUrl; // استخدام imageUrl من الباك إند
        this.uploadingImage = false;
        alert('Image uploaded successfully');
        // إزالة الملف المحدد بعد الرفع الناجح
        this.selectedFile = null;
        // إعادة تعيين input الملف
        const fileInput = document.getElementById('productImage') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
      },
      error: (error) => {
        console.error('Error uploading image:', error);
        this.uploadingImage = false;
        
        // معالجة أفضل للأخطاء
        let errorMessage = 'Error uploading image';
        if (error.status === 415) {
          errorMessage = 'Unsupported file type. Please use JPEG, PNG, or GIF.';
        } else if (error.status === 413) {
          errorMessage = 'File size too large. Please use a smaller image.';
        } else if (error.status === 401) {
          errorMessage = 'Authentication required. Please login again.';
        } else if (error.status === 403) {
          errorMessage = 'Permission denied. Only vendors can upload images.';
        } else if (error.error && error.error.message) {
          errorMessage = error.error.message;
        }
        
        alert(errorMessage);
      }
    });
  }

  createProduct() {
    if (!this.productForm.name || !this.productForm.description || !this.productForm.price) {
      alert('Please fill in all required fields');
      return;
    }

    // Validate image based on selected method
    if (this.imageUploadMethod === 'url' && !this.productForm.imageURL) {
      alert('Please provide an image URL or switch to file upload');
      return;
    }
    
    if (this.imageUploadMethod === 'upload' && !this.productForm.imageURL) {
      alert('Please upload an image or switch to URL method');
      return;
    }

    this.vendorService.createProduct(this.productForm).subscribe({
      next: (response) => {
        alert('Product created successfully');
        this.resetProductForm();
        this.loadProducts();
      },
      error: (error) => {
        console.error('Error creating product:', error);
        alert('Error creating product');
      }
    });
  }

  editProduct(product: ProductResponse) {
    this.isEditing = true;
    this.editingProductId = product.productID;
    this.productForm = {
      name: product.name,
      description: product.description,
      price: product.price,
      imageURL: product.imageURL,
      quantity: product.quantity,
      category: '' // You might want to add category to ProductResponse
    };
  }

  updateProduct() {
    if (!this.editingProductId) return;

    this.vendorService.updateProduct(this.editingProductId, this.productForm).subscribe({
      next: (response) => {
        alert('Product updated successfully');
        this.resetProductForm();
        this.loadProducts();
      },
      error: (error) => {
        console.error('Error updating product:', error);
        alert('Error updating product');
      }
    });
  }

  deleteProduct(productId: number) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.vendorService.deleteProduct(productId).subscribe({
        next: () => {
          alert('Product deleted successfully');
          this.loadProducts();
        },
        error: (error) => {
          console.error('Error deleting product:', error);
          alert('Error deleting product');
        }
      });
    }
  }

  resetProductForm() {
    this.productForm = {
      name: '',
      description: '',
      price: 0,
      imageURL: '',
      quantity: 0,
      category: ''
    };
    this.isEditing = false;
    this.editingProductId = null;
    this.selectedFile = null;
    this.imageUploadMethod = 'url';
  }

  // === ORDER METHODS ===
  loadOrders() {
    this.loading = true;
    this.vendorService.getMyOrders().subscribe({
      next: (data) => {
        this.orders = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading orders:', error);
        this.loading = false;
      }
    });
  }

  updateOrderStatus(orderId: number, newStatus: string) {
    this.vendorService.updateOrderStatus(orderId, newStatus).subscribe({
      next: () => {
        alert('Order status updated successfully');
        this.loadOrders();
      },
      error: (error) => {
        console.error('Error updating order status:', error);
        alert('Error updating order status');
      }
    });
  }

  // === OFFER METHODS ===
  addOffer(productId: number) {
    this.offerForm.productID = productId;
    
    if (!this.offerForm.newPrice || !this.offerForm.startDate || !this.offerForm.endDate) {
      alert('Please fill in all offer details');
      return;
    }

    this.vendorService.addOffer(this.offerForm).subscribe({
      next: () => {
        alert('Offer added successfully');
        this.loadProducts();
        this.resetOfferForm();
      },
      error: (error) => {
        console.error('Error adding offer:', error);
        alert('Error adding offer');
      }
    });
  }

  deleteOffer(offerId: number) {
    if (confirm('Are you sure you want to delete this offer?')) {
      this.vendorService.deleteOffer(offerId).subscribe({
        next: () => {
          alert('Offer deleted successfully');
          this.loadProducts();
        },
        error: (error) => {
          console.error('Error deleting offer:', error);
          alert('Error deleting offer');
        }
      });
    }
  }

  resetOfferForm() {
    this.offerForm = {
      productID: 0,
      newPrice: 0,
      startDate: new Date(),
      endDate: new Date()
    };
  }

  // === STORE EDITING METHODS ===
  editStore() {
    if (this.myStore) {
      this.storeEditForm = {
        name: this.myStore.name,
        description: this.myStore.description || '',
        logoURL: this.myStore.logoURL || '',
        primaryColor: this.myStore.primaryColor || '',
        secondaryColor: this.myStore.secondaryColor || '',
        keywords: this.myStore.keywords || []
      };
      this.isEditingStore = true;
    }
  }

  saveStoreChanges() {
    if (this.myStore && this.storeEditForm) {
      // Validate required fields
      if (!this.storeEditForm.name.trim()) {
        alert('Store name is required');
        return;
      }

      // Validate logo based on selected method
      if (this.logoUploadMethod === 'url' && !this.storeEditForm.logoURL) {
        if (confirm('No logo URL provided. Continue without logo?')) {
          // Continue without logo
        } else {
          return;
        }
      }

      this.loading = true;
      this.storeService.updateStore(this.myStore.storeID, this.storeEditForm).subscribe({
        next: (response: any) => {
          console.log('Store updated successfully:', response);
          this.isEditingStore = false;
          this.loadMyStore();
          this.loading = false;
          alert('Store updated successfully!');
        },
        error: (error: any) => {
          console.error('Error updating store:', error);
          this.loading = false;
          let errorMessage = 'Error updating store';
          if (error.error?.message) {
            errorMessage = error.error.message;
          } else if (error.message) {
            errorMessage = error.message;
          }
          alert(errorMessage);
        }
      });
    }
  }

  cancelStoreEdit() {
    this.isEditingStore = false;
    this.logoUploadMethod = 'url';
    this.selectedLogoFile = null;
    this.storeEditForm = {
      name: '',
      description: '',
      logoURL: '',
      primaryColor: '',
      secondaryColor: '',
      keywords: []
    };
  }

  // إضافة دالة لاختيار ملف الشعار
  onLogoFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      // تحقق من نوع الملف
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
      if (!allowedTypes.includes(file.type)) {
        alert('Please select a valid image file (JPEG, PNG, or GIF)');
        return;
      }
      
      // تحقق من حجم الملف (5MB حد أقصى)
      const maxSize = 5 * 1024 * 1024; // 5MB
      if (file.size > maxSize) {
        alert('File size must be less than 5MB');
        return;
      }
      
      this.selectedLogoFile = file;
      console.log('Logo file selected:', file.name, 'Size:', file.size, 'Type:', file.type);
    }
  }

  // تحديث دالة رفع شعار المتجر لاستخدام السيرفيس الجديد
  uploadStoreLogo() {
    if (!this.selectedLogoFile) {
      alert('Please select a logo file first');
      return;
    }

    this.uploadingLogo = true;
    this.storeService.uploadStoreLogo(this.selectedLogoFile).subscribe({
      next: (response: any) => {
        console.log('Logo uploaded successfully:', response);
        this.storeEditForm.logoURL = response.logoUrl; // استخدام logoUrl من استجابة الباك إند
        this.uploadingLogo = false;
        this.selectedLogoFile = null;
        alert('Logo uploaded successfully!');
        
        // إعادة تعيين input الملف
        const fileInput = document.getElementById('storeLogo') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
      },
      error: (error: any) => {
        console.error('Error uploading logo:', error);
        this.uploadingLogo = false;
        let errorMessage = 'Error uploading logo';
        if (error.error?.message) {
          errorMessage = error.error.message;
        } else if (error.message) {
          errorMessage = error.message;
        }
        alert(errorMessage);
      }
    });
  }

  addKeyword(keyword: string) {
    if (keyword.trim() && !this.storeEditForm.keywords?.includes(keyword.trim())) {
      if (!this.storeEditForm.keywords) {
        this.storeEditForm.keywords = [];
      }
      this.storeEditForm.keywords.push(keyword.trim());
    }
  }

  removeKeyword(index: number) {
    if (this.storeEditForm.keywords) {
      this.storeEditForm.keywords.splice(index, 1);
    }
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

  hasActiveOffer(product: ProductResponse): boolean {
    if (!product.offers) return false;
    const now = new Date();
    return product.offers.some(offer => 
      new Date(offer.startDate) <= now && new Date(offer.endDate) >= now
    );
  }

  getActiveOffer(product: ProductResponse) {
    if (!product.offers) return null;
    const now = new Date();
    return product.offers.find(offer => 
      new Date(offer.startDate) <= now && new Date(offer.endDate) >= now
    );
  }
}