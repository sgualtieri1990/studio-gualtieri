import {
  afterNextRender,
  Component,
  ElementRef,
  inject,
  input,
  NgZone,
  numberAttribute,
  signal,
} from '@angular/core';
import { MotionPreference } from '../../core/motion';
import { RevealObserver } from '../../core/reveal-observer';

/** Zahl, die beim Auftauchen hochläuft. */
@Component({
  selector: 'app-count-up',
  template: '{{ shown() }}{{ suffix() }}',
  styles: ':host { font-variant-numeric: tabular-nums; }',
})
export class CountUp {
  readonly value = input.required({ transform: numberAttribute });
  readonly suffix = input('');
  readonly duration = input(1100, { transform: numberAttribute });

  protected readonly shown = signal(0);

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const observer = inject(RevealObserver);
    const motion = inject(MotionPreference);
    const zone = inject(NgZone);

    afterNextRender(() => {
      const target = this.value();

      if (motion.reduced()) {
        this.shown.set(target);
        return;
      }

      observer.observe(host, () => {
        const started = performance.now();
        const total = this.duration();

        const step = () => {
          const t = Math.min((performance.now() - started) / total, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          zone.run(() => this.shown.set(Math.round(target * eased)));
          if (t < 1) requestAnimationFrame(step);
        };

        zone.runOutsideAngular(() => requestAnimationFrame(step));
      });
    });
  }
}
