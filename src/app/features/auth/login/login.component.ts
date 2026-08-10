import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink, MatButtonModule, MatFormFieldModule, MatIconModule, MatInputModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  email = '';
  password = '';
  passwordConfirmation = '';
  name = '';
  height = 0;
  birthDate = '';
  mode = signal<'login' | 'register'>('login');
  loading = signal(false);
  error = signal('');

  get passwordMeetsCriteria(): boolean {
    return this.password.length >= 8
      && /[a-z]/.test(this.password)
      && /[A-Z]/.test(this.password)
      && /\d/.test(this.password)
      && /[^A-Za-z0-9]/.test(this.password);
  }

  get passwordsMatch(): boolean {
    return this.passwordConfirmation.length > 0 && this.password === this.passwordConfirmation;
  }

  constructor() {
    const providerError = this.route.snapshot.queryParamMap.get('error');
    if (providerError) {
      this.error.set('Google sign-in could not be completed. Please try again.');
    }
  }

  async submit(): Promise<void> {
    if (this.mode() === 'register' && (!this.passwordMeetsCriteria || !this.passwordsMatch)) {
      this.error.set('Use a valid password and make sure both password fields match.');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    try {
      if (this.mode() === 'login') {
        await this.authService.login(this.email, this.password);
      } else {
        await this.authService.register(this.email, this.password, {
          name: this.name,
          height: this.height,
          birthDate: this.birthDate,
        });
      }

      const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/dashboard';
      await this.router.navigateByUrl(returnUrl);
    } catch (error) {
      this.error.set(error instanceof Error ? error.message : 'Authentication failed.');
    } finally {
      this.loading.set(false);
    }
  }

  signInWithGoogle(): void {
    this.authService.loginWithGoogle();
  }
}
