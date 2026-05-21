"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface CartItem {
  id: number | string;
  slug: string;
  title: string;
  price: number;
  quantity: number;
  image: string;
  provider: string;
  category: string;
  type: "product" | "training";
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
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
    try {
      const stored = localStorage.getItem("tefa_connect_cart");
      if (stored) {
        setCartItems(JSON.parse(stored));
      } else {
        setCartItems(INITIAL_CART);
      }
    } catch (e) {
      setCartItems(INITIAL_CART);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage when cart changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("tefa_connect_cart", JSON.stringify(cartItems));
    }
  }, [cartItems, isLoaded]);

  const addToCart = (item: Omit<CartItem, "quantity"> & { quantity?: number }) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      const qtyToAdd = item.quantity || 1;

      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + qtyToAdd } : i
        );
      }
      return [...prev, { ...item, quantity: qtyToAdd }];
    });
  };

  const removeFromCart = (id: number | string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: number | string, qty: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, qty) } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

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
