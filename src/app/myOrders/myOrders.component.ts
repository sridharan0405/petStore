import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../cart/cart.service';
@Component({
  selector: 'app-my-orders',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './myOrders.component.html',
  styleUrl: './myOrders.component.css'
})
export class MyOrdersComponent implements OnInit {
  private cartService = inject(CartService);

  // For this demo, we use the current cart data to show a "Recent Order"
  items = this.cartService.items;
  subtotal = this.cartService.subtotal;
  
  orderId = '';
  currentDateTime = new Date();

  ngOnInit() {
    this.orderId = Math.random().toString(36).substring(2, 9).toUpperCase();
  }
}