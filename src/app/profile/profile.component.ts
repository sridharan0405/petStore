import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
// Import your service
import { AddressService } from '../services/address.service'; 

interface Order {
  id: string;
  date: string;
  total: number;
  status: string;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  profileForm!: FormGroup;
  orders: Order[] = [];

  // Inject AddressService here
  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private addressService: AddressService 
  ) {}

  ngOnInit(): void {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!isLoggedIn) {
      this.router.navigate(['/login']);
      return;
    }

    this.initForm();
    this.loadData();
  }

  initForm(): void {
    this.profileForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: [''], // Email is often handled separately from address
      phone: [''],
      address1: ['', Validators.required],
      address2: [''],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zip: ['', Validators.required],
      country: ['', Validators.required]
    });
  }

  loadData(): void {
    // Fetch data from the service
    const billingData = this.addressService.getBilling();
    
    // Patch the form with data from the service
    this.profileForm.patchValue(billingData);

    this.orders = [
      { id: 'ORD-1001', date: '2024-04-10', total: 45.99, status: 'Delivered' },
      { id: 'ORD-1042', date: '2024-04-15', total: 120.50, status: 'Shipped' },
      { id: 'ORD-1098', date: '2024-04-18', total: 15.00, status: 'Processing' }
    ];
  }

  onUpdateProfile(): void {
    if (this.profileForm.valid) {
      // Update the service with the new form values
      this.addressService.updateBilling(this.profileForm.value);
      
      console.log('Service state updated:', this.addressService.getBilling());
      alert('Account Information Successfully Updated!');
    } else {
      this.profileForm.markAllAsTouched();
    }
  }

  onLogout(): void {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    this.router.navigate(['/']);
  }
}