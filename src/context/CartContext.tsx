'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '@/src/data/products';
import { SITE } from '@/src/config/site';

export interface CartItem {
  id: string;
  slug: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  categoryLabel: string;
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity?: number, customPackage?: { label: string; price: number }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  minOrderMet: boolean;
  freeShippingMet: boolean;
  distanceToMinOrder: number;
  distanceToFreeShipping: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('apm_cart_v1');
      if (saved) {
        setItems(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Error reading cart from localStorage:', e);
    }
    setIsHydrated(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem('apm_cart_v1', JSON.stringify(items));
    } catch (e) {
      console.warn('Error saving cart to localStorage:', e);
    }
  }, [items, isHydrated]);

  const addItem = (product: Product, quantity = 1, customPackage?: { label: string; price: number }) => {
    const finalPrice = customPackage ? customPackage.price : product.price;
    const finalName = customPackage ? `${product.name} — ${customPackage.label}` : product.name;
    const cartItemId = customPackage ? `${product.id}-${customPackage.label}` : product.id;

    setItems(prev => {
      const existing = prev.find(i => i.id === cartItemId);
      if (existing) {
        return prev.map(i =>
          i.id === cartItemId ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          id: cartItemId,
          slug: product.slug,
          name: finalName,
          price: finalPrice,
          quantity,
          image: product.image,
          categoryLabel: product.categoryLabel,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setItems(prev =>
      prev.map(i => (i.id === id ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const minOrderMet = subtotal >= SITE.rules.minOrder;
  const freeShippingMet = subtotal >= SITE.rules.freeShippingThreshold;
  const distanceToMinOrder = Math.max(0, SITE.rules.minOrder - subtotal);
  const distanceToFreeShipping = Math.max(0, SITE.rules.freeShippingThreshold - subtotal);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        itemCount,
        subtotal,
        minOrderMet,
        freeShippingMet,
        distanceToMinOrder,
        distanceToFreeShipping,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
