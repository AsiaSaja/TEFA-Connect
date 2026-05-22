"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import { CartItem } from "@/lib/types";
import { parseCartItems, validateQuantity } from "@/lib/validation";
import { STORAGE_KEYS, DEFAULTS } from "@/lib/config";

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => boolean;
  removeFromCart: (id: number | string) => void;
  updateQuantity: (id: number | string, qty: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Initial items from the Stitch AI design mockup as fallback if localStorage is empty
const INITIAL_CART: CartItem[] = [
  {
    id: "robotic-arm-kit-industrial-grade",
    slug: "robotic-arm-kit-industrial-grade",
    title: "Robotic Arm Kit Industrial Grade",
    price: 12500000,
    quantity: 1,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYXLer9aM3hEpVc6FeDYcRHG1YqsrPKIwhVxaZHEXqJagSNIbA8ZBZydGFr8UwlJY-B9-61KF_mYgN0wuZw4IYlqJSR2zMtCx2p4pP4kEH0G81RBx1mP576Zs2-JNH9w0HqWxmjClb5XONFQoJi-PoMm2MOaZsUo5ksk665RBsi5y0iHv8Ab1HNM8n5B_BxGMKzcp1WjC0fjJkotkkExZcWQ9dVw_2lGE-zhtZGqA5TjIY0h2fYeXeFCL2gD0UePeWY7L1j3EchyQ",
    provider: "SMK Negeri 1 Surabaya",
    category: "precision_manufacturing",
    type: "product"
  },
  {
    id: "training-iot-esp32-dasar",
    slug: "training-iot-esp32-dasar",
    title: "Training IoT ESP32 Dasar",
    price: 750000,
    quantity: 2,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsC7RlVVhkhzZvp5gS4bM12HUVDzBXKhipLGof-JGXpQaaij41ZhH9eXrzWnSYDk4bnVnt_4arlLOWLsD9P_J9RxqKGUeKB-WCYic8xzP4i5SX6m3NVKl368FAJG-F22UaInyGC6JwPTq4G9JJ98ivhWrBw6WnA8N5u5NybniobEYLtJbV06KA6htdEP5rDTgri2dtXII11cB94qDnxc5hVS8MfiN-j2VTTBJnxlaO3zhPLXUsmmU1nIKO188gyNGJqykQBCqVrFk",
    provider: "OSI Training Center",
    category: "school",
    type: "training"
  }
];

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const loadCart = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEYS.CART);
        if (stored) {
          const parsed = parseCartItems(JSON.parse(stored));
          setCartItems(parsed.length > 0 ? parsed : INITIAL_CART);
        } else {
          setCartItems(INITIAL_CART);
        }
      } catch (error) {
        console.error("Error loading cart from storage:", error);
        setCartItems(INITIAL_CART);
      } finally {
        setIsLoaded(true);
      }
    };

    Promise.resolve().then(loadCart);
  }, []);

  // Save to localStorage when cart changes (debounced)
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cartItems));
    } catch (error) {
      console.error("Error saving cart to storage:", error);
    }
  }, [cartItems, isLoaded]);

  const addToCart = useCallback(
    (item: Omit<CartItem, "quantity"> & { quantity?: number }): boolean => {
      // Validate quantity
      const qtyToAdd = Math.max(DEFAULTS.MIN_QUANTITY, Math.min(item.quantity || DEFAULTS.QUANTITY, DEFAULTS.MAX_QUANTITY));
      
      setCartItems((prev) => {
        const existing = prev.find((i) => i.id === item.id);

        if (existing) {
          // Prevent quantity overflow
          const newQuantity = Math.min(existing.quantity + qtyToAdd, DEFAULTS.MAX_QUANTITY);
          return prev.map((i) =>
            i.id === item.id ? { ...i, quantity: newQuantity } : i
          );
        }

        return [...prev, { ...item, quantity: qtyToAdd }];
      });

      return true;
    },
    []
  );

  const removeFromCart = useCallback((id: number | string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id: number | string, qty: number) => {
    const { quantity: validatedQty } = validateQuantity(qty);
    
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: validatedQty } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
