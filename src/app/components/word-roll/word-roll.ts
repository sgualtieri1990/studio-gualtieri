import {
  afterNextRender,
  Component,
  DestroyRef,
  inject,
  input,
  NgZone,
  numberAttribute,
  signal,
} from '@angular/core';
import { MotionPreference } from '../../core/motion';

/** Wörter, die vertikal durchrollen. Bei reduzierter Bewegung bleibt das erste stehen. */
@Component({
  selector: 'app-word-roll',
  template: `
    <span class="viewport" [style.--i]="index()">
      <span class="stack">
        @for (word of words(); track word) {
          <span class="word">{{ word }}</span>
        }
      </span>
    </span>
  `,
  styles: `
    :host {
      display: inline-block;
    }

    .viewport {
      display: inline-block;
      height: 1.15em;
      overflow: hidden;
      vertical-align: bottom;
      clip-path: inset(0 -20% 0 -5%);
    }

    .stack {
      display: flex;
      flex-direction: column;
      transform: translateY(calc(var(--i, 0) * -1.15em));
      transition: transform 0.95s var(--ease-in-out);
    }

    .word {
      height: 1.15em;
      line-height: 1.15em;
      white-space: nowrap;
    }
  `,
})
export class WordRoll {
  readonly words = input.required<readonly string[]>();
  readonly interval = input(2800, { transform: numberAttribute });

  protected readonly index = signal(0);

  constructor() {
    const zone = inject(NgZone);
    const motion = inject(MotionPreference);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (motion.reduced()) return;

      const timer = window.setInterval(() => {
        if (document.hidden) return;
        zone.run(() => this.index.set((this.index() + 1) % this.words().length));
      }, this.interval());

      destroyRef.onDestroy(() => window.clearInterval(timer));
    });
  }
}
