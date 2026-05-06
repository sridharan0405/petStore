import { Injectable, signal, computed, effect } from '@angular/core';

export interface CartItem {
  variantId: string;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartItems = signal<CartItem[]>(JSON.parse(localStorage.getItem('cart') || '[]'));
  
  items = this.cartItems.asReadonly();
  
  subtotal = computed(() => 
    this.cartItems().reduce((acc, item) => acc + (item.price * item.quantity), 0)
  );

  constructor() {
    // Automatically sync changes to localStorage
    effect(() => {
      localStorage.setItem('cart', JSON.stringify(this.cartItems()));
    });
  }

  addToCart(product: any, imageUrl: string) {
    this.cartItems.update(prev => {
      const existing = prev.find(i => i.variantId === product.variantId);
      if (existing) {
        return prev.map(i => i.variantId === product.variantId
          ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...product, imageUrl, quantity: 1 }];
    });
  }

updateQuantity(item: CartItem, delta: number) {
  this.cartItems.update(prev => {
    // Find the item to check its potential new quantity
    const targetItem = prev.find(i => i.variantId === item.variantId);
    if (!targetItem) return prev;

    const newQty = targetItem.quantity + delta;

    // If new quantity is less than 1, remove the item
    if (newQty < 1) {
      this.removeFromCart(item);
      return prev.filter(i => i.variantId !== item.variantId);
    }

    // Otherwise, update the quantity normally
    return prev.map(i => 
      i.variantId === item.variantId ? { ...i, quantity: newQty } : i
    );
  });
}

removeFromCart(item: CartItem) {
  this.cartItems.update(prev => prev.filter(i => i.variantId !== item.variantId));
}

  clearCart() {
    this.cartItems.set([]);
  }
}