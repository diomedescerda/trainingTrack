import { afterNextRender, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-overview',
  imports: [RouterLink, MatIconModule],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
})
export class Overview {
  readonly titles = ['stronger', 'consistent', 'focused', 'healthier'];
  readonly titleIndex = signal(0);
  readonly isLoggedIn = computed(() => this.authService.user() !== null);

  private readonly authService = inject(AuthService);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      void this.authService.restoreSession();

      const timer = window.setInterval(() => {
        this.titleIndex.update(index => (index + 1) % this.titles.length);
      }, 2000);

      this.destroyRef.onDestroy(() => window.clearInterval(timer));
    });
  }
}
