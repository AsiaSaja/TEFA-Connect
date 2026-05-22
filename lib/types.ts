/**
 * Centralized type definitions for the TEFA project
 */

// User & Session Types
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'vendor' | 'super-admin';
  avatar?: string;
}

export interface UserSession {
  isLoggedIn: boolean;
  user: UserProfile;
  expiresAt?: number;
}

// Cart Types
export interface CartItem {
  id: number | string;
  slug: string;
  title: string;
  price: number;
  quantity: number;
  image: string;
  provider: string;
  category: string;
  type: 'product' | 'training';
}

export interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => boolean;
  removeFromCart: (id: number | string) => void;
  updateQuantity: (id: number | string, qty: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

// Product Types
export interface Product {
  id: number;
  slug: string;
  title: string;
  category: string;
  provider: string;
  rating: number;
  priceLabel: string;
  priceValue: number | null;
  stockStatus: string;
  stockCount?: number;
  image: string;
  description?: string;
}

// Blog Types
export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  image: string;
  readTime: number;
  views: number;
  featured?: boolean;
}

// Vendor Types
export interface ProjectKarya {
  title: string;
  category: string;
  description: string;
  image: string;
}

export interface VendorReview {
  reviewerName: string;
  rating: number;
  comment: string;
}

export interface VendorProfile {
  name: string;
  location: string;
  rating: string;
  reviewsCount: number;
  productsCount: number;
  transactionsCount: string;
  yearsActive: string;
  joinedDate: string;
  badge: string;
  bannerImage: string;
  logoImage: string;
  about: string;
  departments: string;
  address: string;
  projects: ProjectKarya[];
  reviews: VendorReview[];
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}
