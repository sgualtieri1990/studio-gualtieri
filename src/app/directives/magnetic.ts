import {
  afterNextRender,
  Directive,
  ElementRef,
  inject,
  input,
  NgZone,
  numberAttribute,
} from '@angular/core';
import { clamp, lerp, MotionPreference } from '../core/motion';

/**
 * Lässt ein Element dem Zeiger entgegenkommen — spürbar, aber dezent.
 * Läuft komplett außerhalb der Change Detection.
 */
@Directive({
  selector: '[magnetic]',
  host: { '[style.will-change]': "'transform'" },
})
export class Magnetic {
  /** Maximale Auslenkung in Pixeln. */
  readonly strength = input(14, { alias: 'magnetic', transform: numberAttribute });

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const zone = inject(NgZone);
    const motion = inject(MotionPreference);

    afterNextRender(() => {
      if (motion.reduced() || !window.matchMedia('(pointer: fine)').matches) return;

      let targetX = 0;
      let targetY = 0;
      let x = 0;
      let y = 0;
      let frame = 0;

      const render = () => {
        x = lerp(x, targetX, 0.14);
        y = lerp(y, targetY, 0.14);
        host.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;

        if (Math.abs(x - targetX) > 0.05 || Math.abs(y - targetY) > 0.05) {
          frame = requestAnimationFrame(render);
        } else {
          frame = 0;
          if (targetX === 0 && targetY === 0) host.style.transform = '';
        }
      };

      const start = () => {
        if (!frame) frame = requestAnimationFrame(render);
      };

      zone.runOutsideAngular(() => {
        host.addEventListener('pointermove', (event: PointerEvent) => {
          const box = host.getBoundingClientRect();
          const max = this.strength();
          targetX = clamp(((event.clientX - (box.left + box.width / 2)) / box.width) * max * 2, -max, max);
          targetY = clamp(((event.clientY - (box.top + box.height / 2)) / box.height) * max * 2, -max, max);
          start();
        });

        host.addEventListener('pointerleave', () => {
          targetX = 0;
          targetY = 0;
          start();
        });
      });
    });
  }
}
