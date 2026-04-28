import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  ReactiveFormsModule, 
  FormBuilder, 
  FormGroup, 
  Validators, 
  AbstractControl, 
  ValidationErrors 
} from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  /**
   * Initializes the form with three distinct sections as requested
   */
  private initForm(): void {
    this.registerForm = this.fb.group({
      // 1. User Information
      userId: ['', [Validators.required, Validators.minLength(4)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      repeatPassword: ['', [Validators.required]],

      // 2. Account Information
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      address1: ['', Validators.required],
      address2: [''],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zip: ['', Validators.required],
      country: ['', Validators.required],

      // 3. Profile Information
      languagePreference: ['English'], // Default value
      favouriteCategory: ['Dogs'],    // Default value
      enableMyList: [false],
      enableMyBanner: [false]
    }, { 
      // Attach custom validator to the whole group to compare passwords
      validators: this.passwordMatchValidator 
    });
  }

  /**
   * Custom validator to ensure password and repeatPassword are identical
   */
  private passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const repeatPassword = control.get('repeatPassword');

    if (password && repeatPassword && password.value !== repeatPassword.value) {
      return { passwordMismatch: true };
    }
    return null;
  }

  /**
   * Handles form submission
   */
  onSubmit(): void {
    if (this.registerForm.valid) {
      // Capture the form data
      const formData = this.registerForm.value;
      
      console.log('Successfully Registered:', formData);
      
      // Feedback to user
      alert('Account Information Saved Successfully!');
      
      // Redirect to login or home
      this.router.navigate(['/login']);
    } else {
      // Mark fields as touched to show validation errors in UI
      this.registerForm.markAllAsTouched();
      alert('Please fill in all required fields correctly.');
    }
  }

  // Getter for easy access to form controls in HTML template (optional)
  get f() { return this.registerForm.controls; }
}