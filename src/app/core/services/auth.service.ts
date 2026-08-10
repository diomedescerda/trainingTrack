import { Injectable, signal } from '@angular/core';

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
}

export interface RegistrationDetails {
  name: string;
  height: number;
  birthDate: string;
}

interface AuthResponse {
  user?: AuthUser;
  message?: string;
  errors?: string[];
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly apiUrl = 'http://localhost:8080/api/auth';
  private sessionChecked = false;
  private sessionRequest?: Promise<AuthUser | null>;

  readonly user = signal<AuthUser | null>(null);

  async restoreSession(): Promise<AuthUser | null> {
    if (this.sessionChecked) {
      return this.user();
    }

    this.sessionRequest ??= fetch(`${this.apiUrl}/me`, {
      credentials: 'include',
    })
      .then(async response => {
        if (!response.ok) {
          return null;
        }

        const user = await response.json() as AuthUser;
        this.user.set(user);
        return user;
      })
      .catch(() => null)
      .finally(() => {
        this.sessionChecked = true;
      });

    return this.sessionRequest;
  }

  async login(email: string, password: string): Promise<void> {
    const response = await fetch(`${this.apiUrl}/login`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    await this.setUserFromResponse(response);
  }

  async register(email: string, password: string, details: RegistrationDetails): Promise<void> {
    const response = await fetch(`${this.apiUrl}/register`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, ...details }),
    });

    await this.setUserFromResponse(response);
  }

  loginWithGoogle(): void {
    window.location.assign(`${this.apiUrl}/google`);
  }

  async logout(): Promise<void> {
    await fetch(`${this.apiUrl}/logout`, {
      method: 'POST',
      credentials: 'include',
    });
    this.user.set(null);
    this.sessionChecked = true;
  }

  private async setUserFromResponse(response: Response): Promise<void> {
    const body = await response.json() as AuthUser | AuthResponse;
    if (!response.ok) {
      const error = 'errors' in body && body.errors?.length
        ? body.errors.join(' ')
        : ('message' in body ? body.message : undefined);
      throw new Error(error ?? 'Authentication failed.');
    }

    this.user.set(body as AuthUser);
    this.sessionChecked = true;
  }
}
