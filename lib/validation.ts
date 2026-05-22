/**
 * Validation schemas for the TEFA project
 * Using Zod for runtime type safety
 */

import { z } from 'zod';

// User Session Validation
export const UserProfileSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(100),
  email: z.string().email(),
  role: z.enum(['admin', 'user', 'vendor', 'super-admin']),
  avatar: z.string().optional(),
});

export const UserSessionSchema = z.object({
  isLoggedIn: z.boolean(),
  user: UserProfileSchema,
  expiresAt: z.number().optional(),
});

// Cart Item Validation
export const CartItemSchema = z.object({
  id: z.union([z.number(), z.string()]),
  slug: z.string().min(1),
  title: z.string().min(1),
  price: z.number().min(0),
  quantity: z.number().int().min(1).max(100),
  image: z.string().url(),
  provider: z.string().min(1),
  category: z.string().min(1),
  type: z.enum(['product', 'training']),
});

// Product Validation
export const ProductSchema = z.object({
  id: z.number(),
  slug: z.string().min(1),
  title: z.string().min(1),
  category: z.string().min(1),
  provider: z.string().min(1),
  rating: z.number().min(0).max(5),
  priceLabel: z.string(),
  priceValue: z.number().nullable(),
  stockStatus: z.string(),
  stockCount: z.number().optional(),
  image: z.string().url().optional(),
  description: z.string().optional(),
});

// Quantity Validation
export const QuantitySchema = z.object({
  quantity: z.number().int().min(1).max(100),
  stockLimit: z.number().int().min(1),
});

/**
 * Safe parse helpers with error handling
 */

export const parseUserSession = (data: unknown) => {
  try {
    return UserSessionSchema.parse(data);
  } catch (error) {
    console.error('Invalid user session data:', error);
    return null;
  }
};

export const parseCartItems = (data: unknown) => {
  try {
    const parsed = z.array(CartItemSchema).parse(data);
    return parsed;
  } catch (error) {
    console.error('Invalid cart items data:', error);
    return [];
  }
};

export const validateQuantity = (quantity: number, stockLimit: number = 100) => {
  try {
    return QuantitySchema.parse({ quantity, stockLimit });
  } catch (error) {
    console.error('Invalid quantity:', error);
    return { quantity: 1, stockLimit };
  }
};

/**
 * Type exports for use with TypeScript
 */
export type UserProfile = z.infer<typeof UserProfileSchema>;
export type UserSession = z.infer<typeof UserSessionSchema>;
export type CartItem = z.infer<typeof CartItemSchema>;
export type Product = z.infer<typeof ProductSchema>;
