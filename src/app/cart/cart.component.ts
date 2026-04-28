import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService, CartItem } from './cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  private cartService = inject(CartService);
  
  cartItems = this.cartService.items;
  subtotal = this.cartService.subtotal;

  updateQuantity(item: CartItem, delta: number) {
    this.cartService.updateQuantity(item, delta);
  }

  removeFromCart(item: CartItem) {
    this.cartService.removeFromCart(item);
  }
}