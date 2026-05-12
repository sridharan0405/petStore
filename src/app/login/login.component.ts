import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CartService } from '../services/cart.service';
import { UserService } from '../services/user.service';
import { HttpClient} from '@angular/common/http'; 
 
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
 
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient,
    private userService: UserService,
    private cartService: CartService 
  ) {}
 
  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }
 
  onLogin(): void {
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;
 
      const loginPayload = {
        email: username,
        password: password
      };
 
      const apiUrl = 'http://localhost:8090/api/login';
 
      this.http.post<{token: string}>(apiUrl, loginPayload).subscribe({
        next: (response: {token: string}) => {
          console.log('Login successful');
         
          localStorage.setItem('isLoggedIn', 'true');
          localStorage.setItem('token', response.token);
          localStorage.setItem('username', username);
          this.userService.loadUserDetails().subscribe({
          next: (userData) => {
            console.log('User details loaded and Signal set:', userData);
            this.cartService.refreshCart();
            this.router.navigate(['/']);
          },
          error: (err) => {
            console.error('Failed to load user details after login', err);
          }
          });
        },
        error: (err: any) => {
          console.error('Login failed:', err);
          // If backend returns a string error message, it alerts
          const errorMessage = typeof err.error === 'string' ? err.error : 'Invalid credentials';
          alert(errorMessage);
        }
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }
}