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
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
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
    MatProgressSpinnerModule
  ]
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  loading = false;
  error: string | null = null;
  hidePassword = true;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
      role: ['USER', Validators.required]
    });
  }

  ngOnInit(): void {
    // Check if user is already logged in
    this.authService.isAuthenticated().subscribe(isAuthenticated => {
      if (isAuthenticated) {
        if (this.authService.isAdmin()) {
          this.router.navigate(['/admin/dashboard']);
        } else {
          this.router.navigate(['/user/dashboard']);
        }
      }
    });
  }

  goToSignup(): void {
    this.router.navigate(['/signup']);
  }


  onSubmit(): void {
    if (this.loginForm.valid) {
      this.loading = true;
      this.error = null;
      const { username, password, role } = this.loginForm.value;

      this.authService.loginWithRole(username, password, role).subscribe({
        next: (response: any) => {
          this.loading = false;
          console.log('Login response:', response);
          console.log('Selected role:', role);
          console.log('Stored role:', this.authService.getRole());
          console.log('Is admin?', this.authService.isAdmin());
          
          // Redirect based on role immediately
          const userRole = this.authService.getRole();
          console.log('User role after login:', userRole);
          console.log('Form role value:', role);
          console.log('Is admin check:', this.authService.isAdmin());
          
          if (userRole === 'ADMIN') {
            console.log('Redirecting to admin dashboard');
            this.router.navigate(['/admin/dashboard']).then(success => {
              console.log('Admin navigation success:', success);
            });
          } else {
            console.log('Redirecting to user dashboard');
            this.router.navigate(['/user/dashboard']).then(success => {
              console.log('User navigation success:', success);
            });
          }
        },
        error: (err: any) => {
          this.loading = false;
          this.error = err.error?.message || 'Login failed. Please try again.';
          console.error('Login error:', err);
        }
      });
    }
  }
}
