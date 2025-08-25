export const environment = {
  production: true,
  apiUrl: 'https://your-production-api.com/api',
  // رابط الباك إند في الإنتاج
  
  uploadMaxSize: 5 * 1024 * 1024, // 5MB
  supportedImageFormats: ['jpg', 'jpeg', 'png', 'gif'],
  defaultPageSize: 10,
  
  // إعدادات Stripe للإنتاج
  stripePublishableKey: 'pk_live_...',
  
  appName: 'Mall Online',
  appVersion: '1.0.0'
};
