import { booleanAttribute, Component, computed, input, numberAttribute } from '@angular/core';

/** Endlos laufendes Laufband. Verlangsamt beim Überfahren, pausiert bei Fokus. */
@Component({
  selector: 'app-marquee',
  template: `
    <div class="track" [style.--duration.s]="duration()" [class.track--reverse]="reverse()">
      @for (pass of [0, 1]; track pass) {
        <ul class="row" [attr.aria-hidden]="pass === 1 ? 'true' : null">
          @for (item of items(); track item) {
            <li class="item">
              <span>{{ item }}</span>
              <span class="star" aria-hidden="true">✳</span>
            </li>
          }
        </ul>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
      overflow: hidden;
      border-block: 1px solid var(--line);
      padding-block: clamp(0.75rem, 1.6vw, 1.4rem);
      user-select: none;
    }

    .track {
      display: flex;
      width: max-content;
      animation: slide var(--duration, 34s) linear infinite;
    }

    .track--reverse {
      animation-direction: reverse;
    }

    :host(:hover) .track {
      animation-duration: calc(var(--duration, 34s) * 3);
    }

    .row {
      display: flex;
      align-items: center;
    }

    .item {
      display: flex;
      align-items: center;
      gap: clamp(1.2rem, 3vw, 2.6rem);
      padding-inline: clamp(0.6rem, 1.5vw, 1.3rem);
      font-size: clamp(1.1rem, 2.6vw, 2.1rem);
      font-weight: 400;
      letter-spacing: -0.02em;
      white-space: nowrap;
      color: var(--fg-soft);
    }

    .item:nth-child(even) {
      font-family: var(--font-serif);
      font-style: italic;
      color: var(--fg);
    }

    .star {
      color: var(--accent);
      font-size: 0.55em;
    }

    @keyframes slide {
      to {
        transform: translate3d(-50%, 0, 0);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .track {
        animation: none;
      }
    }
  `,
})
export class Marquee {
  readonly items = input.required<readonly string[]>();
  readonly reverse = input(false, { transform: booleanAttribute });
  readonly speed = input(34, { transform: numberAttribute });

  protected readonly duration = computed(() => this.speed());
}
