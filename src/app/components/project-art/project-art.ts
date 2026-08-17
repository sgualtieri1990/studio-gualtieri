import { Component, computed, input, numberAttribute } from '@angular/core';

type Palette = 'citron' | 'cobalt' | 'blush' | 'mono';

/** Deterministischer Zufall: gleicher Seed, gleiches Bild. */
function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Ring {
  cx: number;
  cy: number;
  r: number;
  dash: string;
}

/**
 * Generative Höhenlinien-Grafik statt Stockfoto. Jedes Projekt bekommt über
 * seinen Seed eine eigene, reproduzierbare Komposition.
 */
@Component({
  selector: 'app-project-art',
  template: `
    <svg viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g class="contours">
        @for (line of contours(); track $index) {
          <path [attr.d]="line.d" [attr.stroke-width]="line.width" [attr.opacity]="line.opacity" />
        }
      </g>
      <g class="rings">
        @for (ring of rings(); track $index) {
          <circle
            [attr.cx]="ring.cx"
            [attr.cy]="ring.cy"
            [attr.r]="ring.r"
            [attr.stroke-dasharray]="ring.dash"
          />
        }
      </g>
      <g class="marks">
        @for (dot of dots(); track $index) {
          <circle [attr.cx]="dot.cx" [attr.cy]="dot.cy" [attr.r]="dot.r" />
        }
      </g>
    </svg>
  `,
  host: { '[attr.data-palette]': 'palette()' },
  styles: `
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      background: var(--bg-raised);
      --art-1: var(--fg-faint);
      --art-2: var(--accent);
    }

    :host([data-palette='citron']) {
      --art-2: var(--citron);
    }

    :host([data-palette='cobalt']) {
      --art-2: var(--cobalt);
    }

    :host([data-palette='blush']) {
      --art-2: var(--blush);
    }

    :host([data-palette='mono']) {
      --art-2: var(--fg);
    }

    svg {
      width: 100%;
      height: 100%;
    }

    .contours path {
      fill: none;
      stroke: var(--art-1);
      vector-effect: non-scaling-stroke;
      transform: translateY(var(--art-shift, 0));
      transition: transform 1.2s var(--ease-out);
    }

    .rings circle {
      fill: none;
      stroke: var(--art-2);
      stroke-width: 0.4;
      opacity: 0.85;
      transform-origin: center;
      transform-box: fill-box;
      animation: spin 42s linear infinite;
    }

    .rings circle:nth-child(even) {
      animation-direction: reverse;
      animation-duration: 68s;
    }

    .marks circle {
      fill: var(--art-2);
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .rings circle {
        animation: none;
      }
    }
  `,
})
export class ProjectArt {
  readonly seed = input.required({ transform: numberAttribute });
  readonly palette = input<Palette>('citron');

  private readonly random = computed(() => seededRandom(this.seed() * 7919 + 13));

  protected readonly contours = computed(() => {
    const rand = this.random();
    const count = 22 + Math.floor(rand() * 12);
    const skew = (rand() - 0.5) * 30;

    return Array.from({ length: count }, (_, i) => {
      const base = (i / count) * 150 - 12;
      const amp = 2 + rand() * 9;
      const freq = 0.03 + rand() * 0.06;
      const phase = rand() * Math.PI * 2;
      const points: string[] = [];

      for (let x = -8; x <= 108; x += 4) {
        const y = base + Math.sin(x * freq + phase) * amp + (x / 100) * skew;
        points.push(`${x.toFixed(1)} ${y.toFixed(2)}`);
      }

      return {
        d: `M ${points.join(' L ')}`,
        width: (0.25 + rand() * 0.5).toFixed(2),
        opacity: (0.25 + rand() * 0.5).toFixed(2),
      };
    });
  });

  protected readonly rings = computed<Ring[]>(() => {
    const rand = this.random();
    // Der Ring-Generator läuft absichtlich hinter den Konturen, damit beide
    // Ebenen aus derselben Sequenz stammen und zueinander passen.
    for (let i = 0; i < 40; i++) rand();

    return Array.from({ length: 2 + Math.floor(rand() * 2) }, () => {
      const r = 12 + rand() * 26;
      return {
        cx: Number((18 + rand() * 64).toFixed(1)),
        cy: Number((22 + rand() * 80).toFixed(1)),
        r: Number(r.toFixed(1)),
        dash: rand() > 0.55 ? `${(1 + rand() * 3).toFixed(1)} ${(1 + rand() * 4).toFixed(1)}` : '',
      };
    });
  });

  protected readonly dots = computed(() => {
    const rand = this.random();
    for (let i = 0; i < 80; i++) rand();

    return Array.from({ length: 3 + Math.floor(rand() * 4) }, () => ({
      cx: Number((10 + rand() * 80).toFixed(1)),
      cy: Number((14 + rand() * 96).toFixed(1)),
      r: Number((0.5 + rand() * 1.4).toFixed(2)),
    }));
  });
}
