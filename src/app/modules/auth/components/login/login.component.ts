import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, ILoginRequest } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading = true;
      const { email, password } = this.loginForm.value;

      const loginRequest: ILoginRequest = { email, password };

      this.authService.login(loginRequest).subscribe({
        next: () => {
          this.router.navigate(['/dashboard']);
          this.showMessage('Login successful!');
        },
        error: (error) => {
          this.isLoading = false;
          this.showMessage(error.error?.message || 'Login failed', 'error');
        }
      });
    }
  }

  private showMessage(message: string, type: 'success' | 'error' = 'success'): void {
    // Simple message display - can be enhanced with a proper notification service
    console.log(`${type}: ${message}`);
  }
} 