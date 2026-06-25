export * from './navigation';

export const siteConfig = {
  name: 'GadgetFlow',
  tagline: 'Premium Mobil Aksessuarlar',
  description: 'Eng so‘nggi mobil aksessuarlarni kashf eting — zamonaviy telefon qoplamalaridan tortib kuchli zaryadlovchilargacha.',
  url: 'https://gadgetflow.com',
  ogImage: '/images/og.jpg',
  email: 'hello@gadgetflow.com',
  phone: '+1 (555) 123-4567',
  address: '123 Tech Street, Silicon Valley, CA 94025',
  social: {
    instagram: 'https://instagram.com/gadgetflow',
    twitter: 'https://twitter.com/gadgetflow',
    facebook: 'https://facebook.com/gadgetflow',
    youtube: 'https://youtube.com/@gadgetflow',
  },
};

export const currencies = {
  USD: { symbol: '$', code: 'USD', name: 'AQSH Dollari' },
  EUR: { symbol: '€', code: 'EUR', name: 'Yevro' },
  GBP: { symbol: '£', code: 'GBP', name: 'Britaniya Funta' },
};

export const defaultCurrency = currencies.USD;

export const shippingRates = {
  standard: 4.99,
  express: 12.99,
  free: 0,
};

export const freeShippingThreshold = 50;

export const taxRate = 0.08;

export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  PRODUCT_DETAIL: (id: string) => `/products/${id}`,
  CATEGORIES: '/categories',
  FLASH_SALE: '/flash-sale',
  CART: '/cart',
  WISHLIST: '/wishlist',
  CHECKOUT: '/checkout',
  PROFILE: '/profile',
  ORDERS: '/orders',
  ORDER_DETAIL: (id: string) => `/orders/${id}`,
  LOGIN: '/login',
  REGISTER: '/register',
  OTP_VERIFICATION: '/otp-verification',
  SEARCH: '/search',
  ADMIN: '/admin',
  ADMIN_PRODUCTS: '/admin/products',
  ADMIN_ORDERS: '/admin/orders',
  ADMIN_CATEGORIES: '/admin/categories',
};
