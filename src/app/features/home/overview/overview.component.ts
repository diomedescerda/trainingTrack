import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-overview',
  imports: [RouterLink, MatIconModule],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
})
export class Overview {
  readonly titles = ['stronger', 'consistent', 'focused', 'healthier'];
  readonly titleIndex = signal(0);

  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const timer = window.setInterval(() => {
        this.titleIndex.update(index => (index + 1) % this.titles.length);
      }, 2000);

      this.destroyRef.onDestroy(() => window.clearInterval(timer));
    });
  }
}
