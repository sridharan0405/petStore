import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../cart/cart.service';
import { AddressService } from '../services/address.service';

@Component({
  selector: 'app-order-confirmation',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './orderConfirmation.component.html',
  styleUrl: './orderConfirmation.component.css'
})
export class OrderConfirmationComponent implements OnInit {
  private cartService = inject(CartService);
  private addressService = inject(AddressService);

  billingAddress: any;
  shippingAddress: any;
  
  items = this.cartService.items;
  subtotal = this.cartService.subtotal;
  
  currentDateTime = new Date();
  showPopup = false;

  ngOnInit(): void {
    this.billingAddress = this.addressService.getBilling();
    this.shippingAddress = this.addressService.getShipping();
  }

  confirmOrder() {
    this.showPopup = true; 
  }

  togglePopup() {
    this.showPopup = false;
  }
}