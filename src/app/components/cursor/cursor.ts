import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  NgZone,
  viewChild,
} from '@angular/core';
import { lerp, MotionPreference } from '../../core/motion';

/**
 * Eigener Zeiger: harter Punkt folgt exakt, Ring läuft weich nach.
 * Elemente mit `data-cursor` vergrößern den Ring, ein Attributwert wird
 * als Beschriftung angezeigt (z. B. `data-cursor="Ansehen"`).
 */
@Component({
  selector: 'app-cursor',
  template: `
    <div #ring class="ring" aria-hidden="true"><span #label class="label"></span></div>
    <div #dot class="dot" aria-hidden="true"></div>
  `,
  styles: `
    :host {
      display: none;
    }

    @media (pointer: fine) {
      :host {
        display: block;
        position: fixed;
        inset: 0;
        z-index: 120;
        pointer-events: none;
        mix-blend-mode: difference;
      }
    }

    .ring,
    .dot {
      position: absolute;
      top: 0;
      left: 0;
      border-radius: 999px;
      opacity: 0;
      transition: opacity 0.4s var(--ease-out);
      will-change: transform;
    }

    .ring {
      display: grid;
      place-items: center;
      width: 2.4rem;
      height: 2.4rem;
      margin: -1.2rem 0 0 -1.2rem;
      border: 1px solid #fff;
      transition:
        opacity 0.4s var(--ease-out),
        width 0.45s var(--ease-out),
        height 0.45s var(--ease-out),
        margin 0.45s var(--ease-out),
        background-color 0.45s var(--ease-out);
    }

    .dot {
      width: 5px;
      height: 5px;
      margin: -2.5px 0 0 -2.5px;
      background: #fff;
    }

    :host([data-visible='true']) .ring,
    :host([data-visible='true']) .dot {
      opacity: 1;
    }

    :host([data-hover='true']) .ring {
      width: 5.5rem;
      height: 5.5rem;
      margin: -2.75rem 0 0 -2.75rem;
      background: rgba(255, 255, 255, 0.12);
    }

    :host([data-hover='true']) .dot {
      opacity: 0;
    }

    .label {
      font-family: var(--font-mono);
      font-size: 0.6rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #fff;
      opacity: 0;
      transform: scale(0.8);
      transition:
        opacity 0.3s var(--ease-out),
        transform 0.3s var(--ease-out);
    }

    :host([data-hover='true']) .label {
      opacity: 1;
      transform: none;
    }
  `,
})
export class Cursor {
  private readonly ringRef = viewChild.required<ElementRef<HTMLElement>>('ring');
  private readonly dotRef = viewChild.required<ElementRef<HTMLElement>>('dot');
  private readonly labelRef = viewChild.required<ElementRef<HTMLElement>>('label');

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const zone = inject(NgZone);
    const motion = inject(MotionPreference);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!window.matchMedia('(pointer: fine)').matches) return;

      const ring = this.ringRef().nativeElement;
      const dot = this.dotRef().nativeElement;
      const label = this.labelRef().nativeElement;

      let mouseX = window.innerWidth / 2;
      let mouseY = window.innerHeight / 2;
      let ringX = mouseX;
      let ringY = mouseY;
      let frame = 0;

      const render = () => {
        const ease = motion.reduced() ? 1 : 0.18;
        ringX = lerp(ringX, mouseX, ease);
        ringY = lerp(ringY, mouseY, ease);
        ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
        dot.style.transform = `translate3d(${mouseX.toFixed(2)}px, ${mouseY.toFixed(2)}px, 0)`;
        frame = requestAnimationFrame(render);
      };

      const onMove = (event: PointerEvent) => {
        mouseX = event.clientX;
        mouseY = event.clientY;
        host.dataset['visible'] = 'true';
      };

      const onOver = (event: Event) => {
        const target = (event.target as Element | null)?.closest?.('[data-cursor]');
        if (target instanceof HTMLElement) {
          host.dataset['hover'] = 'true';
          label.textContent = target.dataset['cursor'] ?? '';
        } else {
          host.dataset['hover'] = 'false';
          label.textContent = '';
        }
      };

      const onLeave = () => (host.dataset['visible'] = 'false');

      zone.runOutsideAngular(() => {
        frame = requestAnimationFrame(render);
        window.addEventListener('pointermove', onMove, { passive: true });
        document.addEventListener('pointerover', onOver, { passive: true });
        document.addEventListener('pointerleave', onLeave, { passive: true });
      });

      destroyRef.onDestroy(() => {
        cancelAnimationFrame(frame);
        window.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerover', onOver);
        document.removeEventListener('pointerleave', onLeave);
      });
    });
  }
}
