import {
  afterNextRender,
  Directive,
  ElementRef,
  inject,
  input,
  NgZone,
  numberAttribute,
} from '@angular/core';
import { lerp, MotionPreference } from '../core/motion';

/**
 * Leichte 3D-Neigung für Karten. Erwartet `transform-style: preserve-3d`
 * und eine Perspektive auf dem Elternelement.
 */
@Directive({
  selector: '[tilt]',
})
export class Tilt {
  /** Maximaler Ausschlag in Grad. */
  readonly amount = input(7, { alias: 'tilt', transform: numberAttribute });

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const zone = inject(NgZone);
    const motion = inject(MotionPreference);

    afterNextRender(() => {
      if (motion.reduced() || !window.matchMedia('(pointer: fine)').matches) return;

      let targetX = 0;
      let targetY = 0;
      let rx = 0;
      let ry = 0;
      let frame = 0;

      const render = () => {
        rx = lerp(rx, targetX, 0.1);
        ry = lerp(ry, targetY, 0.1);
        host.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        host.style.setProperty('--tilt-x', ry.toFixed(2));
        host.style.setProperty('--tilt-y', rx.toFixed(2));

        if (Math.abs(rx - targetX) > 0.02 || Math.abs(ry - targetY) > 0.02) {
          frame = requestAnimationFrame(render);
        } else {
          frame = 0;
        }
      };

      const start = () => {
        if (!frame) frame = requestAnimationFrame(render);
      };

      zone.runOutsideAngular(() => {
        host.addEventListener('pointermove', (event: PointerEvent) => {
          const box = host.getBoundingClientRect();
          const max = this.amount();
          targetY = ((event.clientX - (box.left + box.width / 2)) / (box.width / 2)) * max;
          targetX = -((event.clientY - (box.top + box.height / 2)) / (box.height / 2)) * max;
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
