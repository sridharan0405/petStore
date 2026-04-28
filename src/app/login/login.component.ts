import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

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
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onLogin(): void {
    if (this.loginForm.valid) {
      const { username } = this.loginForm.value;
      
      // 1. SET THE LOGIN FLAG (Crucial for the Header logic)
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('username', username);

      console.log('Login successful for:', username);
      
      // 2. Navigate to Profile page immediately
      this.router.navigate(['/profile']); 
    } else {
      this.loginForm.markAllAsTouched();
    }
  }
}