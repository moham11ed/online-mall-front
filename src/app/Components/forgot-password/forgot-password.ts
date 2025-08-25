import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../Services/auth';

@Component({
  selector: 'app-forgot-password',
  imports: [CommonModule, FormsModule, RouterLink],
  standalone: true,
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css'
})
export class ForgotPassword {
  email = '';
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  isEmailSent = false;
  private lastRequestTime = 0;
  private readonly RATE_LIMIT_MS = 60000; // 1 minute between requests

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    if (!this.email || !this.isValidEmail(this.email)) {
      this.errorMessage = 'Please enter a valid email address.';
      return;
    }

    // Rate limiting
    const now = Date.now();
    if (now - this.lastRequestTime < this.RATE_LIMIT_MS) {
      const remainingTime = Math.ceil((this.RATE_LIMIT_MS - (now - this.lastRequestTime)) / 1000);
      this.errorMessage = `Please wait ${remainingTime} seconds before trying again.`;
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.lastRequestTime = now;

    this.authService.forgotPassword(this.email).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.isEmailSent = true;
        this.successMessage = 'Password reset instructions have been sent to your email.';
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Failed to send reset email. Please try again.';
      }
    });
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  backToLogin(): void {
    this.router.navigate(['/login']);
  }

  resendEmail(): void {
    this.isEmailSent = false;
    this.successMessage = '';
    this.errorMessage = '';
  }
}
