import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../cart/cart.service';
import { AddressService } from '../services/address.service';
@Component({
  selector: 'app-order-summary',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './orderSummary.component.html',
  styleUrl: './orderSummary.component.css'
})
export class OrderSummaryComponent implements OnInit {
  private cartService = inject(CartService);
  private addressService = inject(AddressService);

  items = this.cartService.items;
  subtotal = this.cartService.subtotal;
  userName = '';
  userEmail = '';
  
  orderId = '';
  currentDateTime = new Date();

  ngOnInit() {
    this.orderId = Math.random().toString(36).substring(2, 9).toUpperCase();
    this.userName = this.addressService.getFullName(); 
    this.userEmail = this.addressService.getEmail();
  }

  clear(){
    this.cartService.clearCart();
  }

  printPage() {
    window.print();
  }
}