import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AddressService } from '../services/address.service';

interface UserProfile {
  userName: string;
  email: string;
  phNo: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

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
  
  userSignal = signal<UserProfile | null>(null);

  private profileApi = 'http://localhost:8090/api/user/me';
  private updateUrl = 'http://localhost:8090/api/user/update';

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private http: HttpClient,
    private addressService: AddressService 
  ) {}

  ngOnInit(): void {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (!isLoggedIn) {
      this.router.navigate(['/login']);
      return;
    }

    this.initForm();
    this.fetchUserProfile();
    this.loadOrders();
  }

  initForm(): void {
    this.profileForm = this.fb.group({
      userName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      address: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zip: ['', Validators.required],
      country: ['', Validators.required]
    });
  }

  fetchUserProfile(): void {
    const token = localStorage.getItem('token');
    
    if (!token) {
      this.onLogout();
      return;
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    this.http.get<UserProfile>(this.profileApi, { headers }).subscribe({
      next: (userData) => {
        this.userSignal.set(userData);
        const data = this.userSignal();
        if (data) {
          this.profileForm.patchValue({
            userName: data.userName,
            email: data.email,
            phone: data.phNo,
            address: data.address,
            city: data.city,
            state: data.state,
            zip: data.pincode,
            country: data.country
          });
        }
      },
      error: (err) => {
        console.error('Error fetching profile:', err);
        if (err.status === 403 || err.status === 401) {
          this.onLogout();
        }
      }
    });
  }

  loadOrders(): void {
    this.orders = [
      { id: 'ORD-1001', date: '2024-04-10', total: 45.99, status: 'Delivered' },
      { id: 'ORD-1042', date: '2024-04-15', total: 120.50, status: 'Shipped' },
      { id: 'ORD-1098', date: '2024-04-18', total: 15.00, status: 'Processing' }
    ];
  }

  onUpdateProfile(): void {
    if (this.profileForm.valid) {
      const token = localStorage.getItem('token');
      
      if (!token) {
        this.onLogout();
        return;
      }

      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`
      });

      const formData = this.profileForm.value;

      const payload = {
        userName: formData.userName,
        password: "", 
        email: formData.email,
        phNo: formData.phone,
        address: formData.address, 
        city: formData.city,
        pincode: formData.zip,      
        state: formData.state,
        country: formData.country
      };

      this.http.put(this.updateUrl, payload, { headers, responseType: 'text' }).subscribe({
        next: (response) => {
          console.log('Update Success:', response);
          alert('Account Information successfully updated!');
          this.fetchUserProfile(); 
        },
        error: (err) => {
          console.error('Update failed:', err);
          if (err.status === 403 || err.status === 401) {
            alert('Unauthorized: Session might have expired.');
            this.onLogout();
          } else {
            alert('Failed to update profile. Please check console for details.');
          }
        }
      });

    } else {
      this.profileForm.markAllAsTouched();
    }
  }

  onLogout(): void {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    this.router.navigate(['/login']);
  }
}