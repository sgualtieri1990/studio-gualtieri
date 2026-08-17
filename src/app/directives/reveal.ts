import {
  afterNextRender,
  Directive,
  ElementRef,
  inject,
  input,
  numberAttribute,
  signal,
} from '@angular/core';
import { MotionPreference } from '../core/motion';
import { RevealObserver } from '../core/reveal-observer';

/**
 * Enthüllt Elemente beim Scrollen.
 *
 * `reveal` — Standardvariante schiebt und blendet ein.
 * `reveal="mask"` — Zeile fährt hinter einer Maske hoch (für Typografie).
 */
@Directive({
  selector: '[reveal]',
  host: {
    '[attr.data-reveal]': "mode() === 'mask' ? null : state()",
    '[attr.data-reveal-mask]': "mode() === 'mask' ? state() : null",
    '[style.--reveal-delay]': "delay() ? delay() + 'ms' : null",
  },
})
export class Reveal {
  readonly mode = input('shift', {
    alias: 'reveal',
    transform: (value: string) => (value === 'mask' ? 'mask' : 'shift'),
  });
  readonly delay = input(0, { alias: 'revealDelay', transform: numberAttribute });

  protected readonly state = signal<'' | 'in'>('');

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const observer = inject(RevealObserver);
    const motion = inject(MotionPreference);

    afterNextRender(() => {
      if (motion.reduced()) {
        this.state.set('in');
        return;
      }
      observer.observe(host, () => this.state.set('in'));
    });
  }
}
