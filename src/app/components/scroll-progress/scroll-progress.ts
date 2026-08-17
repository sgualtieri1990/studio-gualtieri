import { afterNextRender, Component, DestroyRef, inject, NgZone, signal } from '@angular/core';

/** Senkrechte Fortschrittsanzeige am rechten Rand, inklusive Prozentwert. */
@Component({
  selector: 'app-scroll-progress',
  template: `
    <div class="rail" aria-hidden="true"><span class="fill" [style.--p]="progress()"></span></div>
    <span class="value mono" aria-hidden="true">{{ percent() }}</span>
  `,
  styles: `
    :host {
      position: fixed;
      right: clamp(0.6rem, 1.6vw, 1.4rem);
      top: 50%;
      z-index: 80;
      display: none;
      flex-direction: column;
      align-items: center;
      gap: 0.9rem;
      transform: translateY(-50%);
      pointer-events: none;
    }

    @media (min-width: 900px) {
      :host {
        display: flex;
      }
    }

    .rail {
      position: relative;
      width: 1px;
      height: 22vh;
      background: var(--line);
      overflow: hidden;
    }

    .fill {
      position: absolute;
      inset: 0;
      background: var(--accent);
      transform: scaleY(var(--p, 0));
      transform-origin: top;
    }

    .value {
      font-size: 0.62rem;
      color: var(--fg-faint);
      writing-mode: vertical-rl;
      letter-spacing: 0.2em;
    }
  `,
})
export class ScrollProgress {
  protected readonly progress = signal(0);
  protected readonly percent = signal('00');

  constructor() {
    const zone = inject(NgZone);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      let frame = 0;

      const update = () => {
        frame = 0;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
        zone.run(() => {
          this.progress.set(ratio);
          this.percent.set(String(Math.round(ratio * 100)).padStart(2, '0'));
        });
      };

      const onScroll = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };

      zone.runOutsideAngular(() => {
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
      });

      destroyRef.onDestroy(() => {
        if (frame) cancelAnimationFrame(frame);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      });
    });
  }
}
