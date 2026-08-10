import { Component, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon'
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  imports: [
    MatIconModule,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class Sidebar {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  pinned = signal(false);
  hovered = signal(false);

  get expanded(): boolean {
    return this.pinned() || this.hovered();
  }

  toggle() { this.pinned.set(!this.pinned()); }
  onMouseEnter() { this.hovered.set(true); }
  onMouseLeave() { this.hovered.set(false); }

  async logout() {
    await this.authService.logout();
    await this.router.navigateByUrl('/login');
  }
}
