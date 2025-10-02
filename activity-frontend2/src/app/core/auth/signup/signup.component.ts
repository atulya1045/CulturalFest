import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class SignupComponent implements OnInit {
  signupForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.signupForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      emergencyContactName: ['', Validators.required],
      emergencyContactPhone: ['', Validators.required],
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
      role: ['USER', Validators.required]
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.signupForm.valid) {
      this.loading = true;
      const formData = this.signupForm.value;
      
      // Check if passwords match
      if (formData.password !== formData.confirmPassword) {
        alert('Passwords do not match!');
        this.loading = false;
        return;
      }

      // Call auth service
      this.authService.signup(formData).subscribe({
        next: (response) => {
          console.log('Signup successful:', response);
          console.log('Form role:', formData.role);
          console.log('Stored role after signup:', this.authService.getRole());
          console.log('Is admin after signup:', this.authService.isAdmin());
          
          // Redirect based on role
          if (formData.role === 'ADMIN') {
            console.log('Redirecting to admin dashboard from signup');
            this.router.navigate(['/admin/dashboard']).then(success => {
              console.log('Admin signup navigation success:', success);
            });
          } else {
            console.log('Redirecting to user dashboard from signup');
            this.router.navigate(['/user/dashboard']).then(success => {
              console.log('User signup navigation success:', success);
            });
          }
        },
        error: (error) => {
          console.error('Signup failed:', error);
          alert('Signup failed. Please try again.');
          this.loading = false;
        }
      });
    } else {
      alert('Please fill in all required fields correctly.');
    }
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
