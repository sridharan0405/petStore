import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

// Import the service
import { AddressService } from '../services/address.service';

@Component({
  selector: 'app-shipping-address',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './shipping-address.component.html',
  styleUrls: ['./shipping-address.component.css']
})
export class ShippingAddressComponent implements OnInit {
  shippingForm!: FormGroup;

  // Inject the service
  constructor(
    private fb: FormBuilder, 
    private router: Router, 
    private addressService: AddressService
  ) {}

  ngOnInit(): void {
    this.shippingForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      address1: ['', Validators.required],
      address2: [''],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zip: ['', Validators.required],
      country: ['', Validators.required]
    });

    // Populate the form with the current shipping address from the service
    this.shippingForm.patchValue(this.addressService.getShipping());
  }

  onContinue() {
    if (this.shippingForm.valid) {
      // Save the edited shipping data to the service
      this.addressService.updateShipping(this.shippingForm.value);
      
      // Navigate to the final order summary page
      this.router.navigate(['/cart/orderConfirmation']);
    } else {
      this.shippingForm.markAllAsTouched();
    }
  }
}