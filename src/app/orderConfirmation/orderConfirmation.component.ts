import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../cart/cart.service';
// Import the service
import { AddressService } from '../services/address.service';

@Component({
  selector: 'app-order-confirmation',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './orderConfirmation.component.html',
  styleUrl: './orderConfirmation.component.css'
})
export class OrderConfirmationComponent implements OnInit {
  // Inject the services
  private cartService = inject(CartService);
  private addressService = inject(AddressService);

  billingAddress: any;
  shippingAddress: any;
  
  items = this.cartService.items;
  subtotal = this.cartService.subtotal;
  
  currentDateTime = new Date();
  showPopup = false;

  ngOnInit(): void {
    // Load the latest data from the service
    this.billingAddress = this.addressService.getBilling();
    this.shippingAddress = this.addressService.getShipping();
  }

  confirmOrder() {
    // Process payment/order here
    this.showPopup = true;
    this.cartService.clearCart(); 
  }

  togglePopup() {
    this.showPopup = false;
  }
}