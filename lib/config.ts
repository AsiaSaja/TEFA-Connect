/**
 * Global configuration and constants
 */

// Storage Keys
export const STORAGE_KEYS = {
  CART: 'tefa_connect_cart',
  USER_SESSION: 'tefa_user_session',
  PREFERENCES: 'tefa_user_preferences',
} as const;

// Defaults
export const DEFAULTS = {
  PRODUCT_IMAGE: '/images/placeholder-product.png',
  ARTICLE_IMAGE: '/images/placeholder-article.png',
  VENDOR_IMAGE: '/images/placeholder-vendor.png',
  QUANTITY: 1,
  MAX_QUANTITY: 100,
  MIN_QUANTITY: 1,
  STOCK_LIMIT: 15,
  NOTIFICATION_COUNT: 0,
  CART_AUTO_SAVE_DELAY: 1000, // ms
  SESSION_TIMEOUT: 24 * 60 * 60 * 1000, // 24 hours
} as const;

// Contact Information
export const CONTACT_INFO = {
  PHONE: '+62 21 555 1234',
  EMAIL: 'info@tefaconnect.id',
  ADDRESS: 'Jl. Teknologi Industri No. 45, Jakarta Selatan',
  WHATSAPP_NUMBER: '628123456789',
} as const;

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  CART: '/cart',
  MARKETPLACE: '/marketplace',
  BLOG: '/blog',
  TRAINING: '/training',
  KONSULTASI: '/konsultasi',
  PENDAMPINGAN: '/pendampingan',
  SOLUSI: '/solusi',
  TENTANG_KAMI: '/tentang-kami',
  KONTAK: '/kontak',
  PORTOFOLIO: '/portofolio',
  ADMIN: {
    DASHBOARD: '/school/dashboard',
    PRODUCTS: '/school/products',
    PRODUCTS_ADD: '/school/products/add',
    ORDERS: '/school/orders',
    PROFILE: '/school/profile',
  },
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  MAX_PAGE_SIZE: 100,
  DEFAULT_PAGE: 1,
} as const;

// Cache durations (in ms)
export const CACHE_DURATION = {
  SHORT: 5 * 60 * 1000, // 5 minutes
  MEDIUM: 30 * 60 * 1000, // 30 minutes
  LONG: 24 * 60 * 60 * 1000, // 24 hours
} as const;

// Admin Dashboard Configuration
export const ADMIN_CONFIG = {
  NOTIFICATION_COUNT: 12,
  DEFAULT_STOCK_LIMIT: 15,
  MAX_PRODUCTS_PER_PAGE: 20,
  CHART_COLORS: {
    PRIMARY: '#002147',
    SECONDARY: '#00658d',
    SUCCESS: '#00A86B',
    WARNING: '#FFA500',
    ERROR: '#B3261E',
  },
} as const;

// User Roles
export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  VENDOR: 'vendor',
  SUPER_ADMIN: 'super-admin',
} as const;

// Product Categories
export const PRODUCT_CATEGORIES = [
  'Pertanian',
  'Fashion',
  'Kuliner',
  'IoT & Robotik',
  'Otomotif',
  'Percetakan',
  'Produk Digital',
] as const;

// Training Categories
export const TRAINING_CATEGORIES = [
  'TEFA',
  'Web Dev',
  'Mobile Dev',
  'IoT',
  'Cybersecurity',
  'AI',
] as const;

// Toast messages
export const TOAST_MESSAGES = {
  ADDED_TO_CART: 'Produk berhasil ditambahkan ke keranjang',
  REMOVED_FROM_CART: 'Produk dihapus dari keranjang',
  CART_CLEARED: 'Keranjang belanja dikosongkan',
  ERROR_ADDING_CART: 'Gagal menambahkan produk ke keranjang',
  ERROR_SESSION: 'Terjadi kesalahan pada sesi Anda',
  SESSION_EXPIRED: 'Sesi Anda telah berakhir, silakan login kembali',
} as const;

// Feature flags (for future use)
export const FEATURE_FLAGS = {
  PAYMENT_ENABLED: false,
  LIVE_CHAT_ENABLED: false,
  RECOMMENDATION_ENGINE: false,
  ADVANCED_ANALYTICS: false,
} as const;
