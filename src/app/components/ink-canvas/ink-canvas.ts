import {
  afterNextRender,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  NgZone,
  viewChild,
} from '@angular/core';
import { MotionPreference } from '../../core/motion';
import { Theme } from '../../core/theme';

interface Particle {
  x: number;
  y: number;
  px: number;
  py: number;
  speed: number;
  life: number;
  maxLife: number;
  color: [number, number, number];
  width: number;
}

const INK_PALETTE: [number, number, number][] = [
  [229, 255, 79],
  [74, 92, 255],
  [255, 111, 94],
  [238, 236, 228],
];

const PAPER_PALETTE: [number, number, number][] = [
  [26, 26, 60],
  [43, 43, 216],
  [190, 60, 40],
  [90, 88, 80],
];

/**
 * Strömungsfeld aus Partikelspuren als Hintergrund der ganzen Seite.
 * Reagiert auf den Zeiger, pausiert im Hintergrund-Tab und wird bei
 * reduzierter Bewegung zu einem einzelnen stillen Bild.
 */
@Component({
  selector: 'app-ink-canvas',
  template: '<canvas #canvas aria-hidden="true"></canvas>',
  styles: `
    :host {
      position: fixed;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      contain: strict;
    }

    canvas {
      width: 100%;
      height: 100%;
      opacity: var(--canvas-opacity);
      mix-blend-mode: var(--canvas-mix);
      transition: opacity 0.8s var(--ease-out);
    }
  `,
})
export class InkCanvas {
  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly motion = inject(MotionPreference);
  private readonly theme = inject(Theme);
  private readonly zone = inject(NgZone);

  private dark = true;
  private resetRequested = false;

  constructor() {
    effect(() => {
      this.dark = this.theme.current() === 'ink';
      this.resetRequested = true;
    });

    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const canvas = this.canvasRef().nativeElement;
      const ctx = canvas.getContext('2d', { alpha: true });
      if (!ctx) return;

      let width = 0;
      let height = 0;
      let particles: Particle[] = [];
      let frame = 0;
      let resizeTimer = 0;

      const pointer = { x: -9999, y: -9999, active: false };
      const POINTER_RADIUS = 260;

      const palette = () => (this.dark ? INK_PALETTE : PAPER_PALETTE);

      const spawn = (): Particle => {
        const pool = palette();
        const x = Math.random() * width;
        const y = Math.random() * height;
        return {
          x,
          y,
          px: x,
          py: y,
          speed: 0.35 + Math.random() * 1.15,
          life: 0,
          maxLife: 180 + Math.random() * 420,
          color: pool[Math.floor(Math.random() * pool.length)],
          width: 0.4 + Math.random() * 1.1,
        };
      };

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);

        const count = Math.round(Math.min(Math.max((width * height) / 16000, 60), 240));
        particles = Array.from({ length: count }, spawn);
      };

      /** Weiches Feld aus überlagerten Sinusflächen — organisch, aber billig. */
      const angleAt = (x: number, y: number, time: number): number => {
        const a =
          Math.sin(x * 0.0016 + time * 0.00022) +
          Math.cos(y * 0.0019 - time * 0.00017) +
          Math.sin((x + y) * 0.0008 + time * 0.00012);
        return a * Math.PI * 0.8;
      };

      const step = (time: number) => {
        if (this.resetRequested) {
          ctx.clearRect(0, 0, width, height);
          particles = particles.map(spawn);
          this.resetRequested = false;
        }

        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = 'rgba(0, 0, 0, 0.035)';
        ctx.fillRect(0, 0, width, height);

        ctx.globalCompositeOperation = this.dark ? 'lighter' : 'source-over';
        ctx.lineCap = 'round';

        for (const p of particles) {
          let angle = angleAt(p.x, p.y, time);
          let speed = p.speed;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < POINTER_RADIUS) {
              const pull = 1 - dist / POINTER_RADIUS;
              // Tangential zum Zeiger: erzeugt einen Wirbel statt einer Explosion.
              angle = Math.atan2(dy, dx) + Math.PI * 0.5 + pull * 0.9;
              speed = p.speed + pull * 2.6;
            }
          }

          p.px = p.x;
          p.py = p.y;
          p.x += Math.cos(angle) * speed;
          p.y += Math.sin(angle) * speed;
          p.life++;

          const outside = p.x < -40 || p.x > width + 40 || p.y < -40 || p.y > height + 40;
          if (outside || p.life > p.maxLife) {
            Object.assign(p, spawn());
            continue;
          }

          const fade = Math.sin((p.life / p.maxLife) * Math.PI);
          const [r, g, b] = p.color;
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(0.16 * fade).toFixed(3)})`;
          ctx.lineWidth = p.width;
          ctx.beginPath();
          ctx.moveTo(p.px, p.py);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }
      };

      const loop = (time: number) => {
        step(time);
        frame = requestAnimationFrame(loop);
      };

      const start = () => {
        if (!frame && !this.motion.reduced()) frame = requestAnimationFrame(loop);
      };

      const stop = () => {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
      };

      const onResize = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          resize();
          if (this.motion.reduced()) renderStill();
        }, 180);
      };

      const onPointerMove = (event: PointerEvent) => {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.active = true;
      };

      const onPointerLeave = () => {
        pointer.active = false;
      };

      const onVisibility = () => (document.hidden ? stop() : start());

      /** Stillbild: dieselbe Komposition, nur ohne laufende Schleife. */
      const renderStill = () => {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < 260; i++) step(i * 16);
      };

      this.zone.runOutsideAngular(() => {
        resize();
        if (this.motion.reduced()) {
          renderStill();
        } else {
          start();
        }

        window.addEventListener('resize', onResize, { passive: true });
        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('pointerleave', onPointerLeave, { passive: true });
        document.addEventListener('visibilitychange', onVisibility);
      });

      destroyRef.onDestroy(() => {
        stop();
        window.clearTimeout(resizeTimer);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerleave', onPointerLeave);
        document.removeEventListener('visibilitychange', onVisibility);
      });
    });
  }
}
