import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AddressService } from '../services/address.service';

@Component({
  selector: 'app-order-address',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './order-address.component.html',
  styleUrls: ['./order-address.component.css']
})
export class OrderAddressComponent implements OnInit {
  orderForm!: FormGroup;

  constructor(
    private fb: FormBuilder, 
    private router: Router, 
    private addressService: AddressService
  ) {}

  ngOnInit(): void {
    this.orderForm = this.fb.group({
      cardType: ['Visa'],
      cardNumber: [''],
      expiryDate: [''],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      address1: ['', Validators.required],
      address2: [''],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zip: ['', Validators.required],
      country: ['', Validators.required],
      shipToDifferentAddress: [false]
    });

    this.orderForm.patchValue(this.addressService.getBilling());
  }

  onContinue() {
    if (this.orderForm.valid) {
      this.addressService.updateBilling(this.orderForm.value);
      
      const needsShipping = this.orderForm.get('shipToDifferentAddress')?.value;
      
      if (needsShipping) {
        this.router.navigate(['/cart/order-address/shipping-address']);
      } else {
        this.addressService.updateShipping(this.orderForm.value);
        this.router.navigate(['/cart/orderConfirmation']);
      }
    } else {
      this.orderForm.markAllAsTouched();
    }
  }
}