import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../cart/cart.service';
@Component({
  selector: 'app-order-summary',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './orderSummary.component.html',
  styleUrl: './orderSummary.component.css'
})
export class OrderSummaryComponent implements OnInit {
  private cartService = inject(CartService);

  items = this.cartService.items;
  subtotal = this.cartService.subtotal;
  
  orderId = '';
  currentDateTime = new Date();

  ngOnInit() {
    // Generate a random ID for the receipt
    this.orderId = Math.random().toString(36).substring(2, 9).toUpperCase();
  }

  printPage() {
    window.print();
  }
}