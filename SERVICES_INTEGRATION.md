# Mall Online - Services & Dashboards Integration

تم تطوير خدمات Angular والـ Dashboards المقابلة لها بناءً على الباك إند المرسل.

## الخدمات المطورة

### 1. AdminService
خدمة إدارة المسؤولين تحتوي على:

#### إدارة المستخدمين:
- `getAllUsers()`: جلب جميع المستخدمين
- `getUserById(id)`: جلب مستخدم بالمعرف
- `updateUserRole(dto)`: تحديث دور المستخدم
- `deleteUser(id)`: حذف مستخدم
- `toggleUserActivation(userId, isActive)`: تفعيل/إلغاء تفعيل المستخدم

#### إدارة البائعين:
- `getVendors()`: جلب جميع البائعين
- `performVendorAction(request)`: تنفيذ عمليات على البائع (موافقة/رفض/تعليق)

#### إدارة المتاجر:
- `getAllStores()`: جلب جميع المتاجر
- `updateStore(id, dto)`: تحديث متجر
- `deleteStore(id)`: حذف متجر

#### إدارة الطلبات:
- `getAllOrders()`: جلب جميع الطلبات
- `getOrderById(id)`: جلب طلب بالمعرف
- `updateOrderStatus(id, status)`: تحديث حالة الطلب
- `deleteOrder(id)`: حذف طلب
- `getOrderGroupedBySeller(id)`: جلب طلب مجمع حسب البائع

#### التقارير والإحصائيات:
- `getCommissionByStore()`: جلب العمولات حسب المتجر
- `getDailySales()`: جلب المبيعات اليومية
- `getTopSellingProducts()`: جلب المنتجات الأكثر مبيعاً

#### الإشعارات:
- `sendNotification(message)`: إرسال إشعار

### 2. VendorService
خدمة إدارة البائعين تحتوي على:

#### إدارة المتجر:
- `getMyStore()`: جلب متجر البائع

#### إدارة المنتجات:
- `getMyProducts()`: جلب منتجات البائع
- `getProductById(id)`: جلب منتج بالمعرف
- `createProduct(dto)`: إنشاء منتج جديد
- `updateProduct(id, dto)`: تحديث منتج
- `deleteProduct(id)`: حذف منتج
- `uploadProductImage(file)`: رفع صورة منتج

#### إدارة الطلبات:
- `getMyOrders()`: جلب طلبات البائع
- `updateOrderStatus(orderId, status)`: تحديث حالة الطلب

#### إدارة العروض:
- `addOffer(dto)`: إضافة عرض
- `deleteOffer(offerId)`: حذف عرض

#### Stripe:
- `createStripeAccount(vendorId)`: إنشاء حساب Stripe

### 3. CustomerService
خدمة إدارة العملاء تحتوي على:

#### إدارة الطلبات:
- `getMyOrders()`: جلب طلبات العميل
- `placeOrder(dto)`: إنشاء طلب جديد

#### إدارة التقييمات:
- `addReview(dto)`: إضافة تقييم
- `updateReview(id, dto)`: تحديث تقييم
- `deleteReview(id)`: حذف تقييم
- `getReviewsByProduct(productId)`: جلب تقييمات منتج
- `getAverageRating(productId)`: جلب متوسط تقييم المنتج

## الـ Dashboards المطورة

### 1. AdminDashboard
لوحة تحكم المسؤول تحتوي على:

#### تبويبات:
- **Users**: إدارة المستخدمين (عرض، تعديل الأدوار، حذف، تفعيل/إلغاء تفعيل)
- **Vendors**: إدارة البائعين (موافقة، رفض، تعليق)
- **Stores**: عرض وإدارة المتاجر
- **Orders**: إدارة الطلبات وتحديث حالاتها
- **Products**: عرض جميع المنتجات
- **Reports**: التقارير والإحصائيات (المبيعات اليومية، المنتجات الأكثر مبيعاً، العمولات)
- **Notifications**: إرسال الإشعارات

### 2. VendorDashboard
لوحة تحكم البائع تحتوي على:

#### تبويبات:
- **Store**: عرض معلومات المتجر (الاسم، الوصف، الألوان، الكلمات المفتاحية)
- **Products**: إدارة المنتجات (إضافة، تعديل، حذف، رفع الصور)
- **Orders**: إدارة الطلبات وتحديث حالاتها
- **Offers**: إدارة العروض (إضافة، حذف)

#### مميزات المنتجات:
- نموذج شامل لإضافة/تعديل المنتجات
- رفع الصور
- عرض المنتجات في grid منظم
- إدارة العروض والخصومات

### 3. CustomerDashboard
لوحة تحكم العميل تحتوي على:

#### تبويبات:
- **Orders**: عرض الطلبات مع حالاتها وتفاصيلها
- **Reviews**: إدارة التقييمات (إضافة، تعديل، حذف)

#### مميزات الطلبات:
- عرض تفاصيل كل طلب
- حالات ملونة للطلبات
- إمكانية إضافة تقييمات للمنتجات المُستلمة

#### مميزات التقييمات:
- نظام نجوم تفاعلي
- modal لإضافة/تعديل التقييمات
- عرض جميع التقييمات لكل منتج

## الأنواع (Types) المُعرّفة

### Admin Types (`types/admin.types.ts`)
- `User`, `UpdateUserRoleDto`, `Vendor`, `VendorActionRequest`
- `Store`, `StoreDto`, `OrderResponse`, `AdminOrderGroupedBySeller`
- `Product`, `DailySales`, `TopProduct`, `CommissionByStore`

### Vendor Types (`types/vendor.types.ts`)
- `Product`, `ProductDto`, `ProductResponse`, `Store`, `StoreDto`
- `Offer`, `OfferDto`, `VendorOrder`, `ProductImageUpload`

### Customer Types (`types/customer.types.ts`)
- `OrderDto`, `OrderResponse`, `Review`, `ReviewDto`, `ProductRating`

## التصميم والـ CSS

تم إنشاء ملفات CSS شاملة لكل dashboard تحتوي على:

### ألوان مميزة لكل دور:
- **Admin**: تدرج أزرق-بنفسجي
- **Vendor**: تدرج أخضر
- **Customer**: تدرج أزرق

### مميزات التصميم:
- تصميم responsive للجوال والتابلت
- تأثيرات hover وtransitions ناعمة
- نظام grid منظم للبطاقات
- جداول منسقة للبيانات
- نماذج متطورة مع validation visual
- أزرار ملونة حسب الوظيفة
- نظام tabs تفاعلي

## كيفية الاستخدام

### 1. إضافة الخدمات للمكونات:
```typescript
constructor(
  private adminService: AdminService,
  private vendorService: VendorService,
  private customerService: CustomerService
) {}
```

### 2. استدعاء البيانات:
```typescript
ngOnInit() {
  this.loadUsers();
  this.loadProducts();
  // إلخ...
}
```

### 3. معالجة الأخطاء:
جميع الخدمات تحتوي على معالجة للأخطاء مع console.error ورسائل للمستخدم.

### 4. التوكن:
الخدمات تستخدم التوكن من localStorage تلقائياً في headers.

## الملاحظات المهمة

1. **Authentication**: تأكد من وجود token صحيح في localStorage
2. **CORS**: تأكد من إعداد CORS في الباك إند للـ Angular app
3. **File Upload**: خدمة رفع الصور تستخدم FormData
4. **Error Handling**: جميع العمليات تحتوي على معالجة أخطاء شاملة
5. **Responsive**: جميع الـ dashboards تدعم الشاشات المختلفة

## النواقص التي يمكن إضافتها مستقبلاً

1. **Charts**: إضافة مكتبة charts للتقارير
2. **Real-time**: WebSocket للتحديثات المباشرة
3. **Pagination**: للجداول الكبيرة
4. **Search/Filter**: للبحث والفلترة
5. **Export**: تصدير التقارير PDF/Excel
6. **Notifications**: نظام إشعارات real-time
7. **Image Gallery**: معرض صور للمنتجات
8. **Drag & Drop**: لرفع الصور
9. **Rich Text Editor**: لوصف المنتجات
10. **Bulk Operations**: عمليات جماعية

تم بناء النظام بطريقة modular وقابلة للتوسع لإضافة هذه المميزات مستقبلاً.
