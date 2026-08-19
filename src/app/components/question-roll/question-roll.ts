import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  NgZone,
  numberAttribute,
  signal,
} from '@angular/core';
import { MotionPreference } from '../../core/motion';

/** Dauer der Rollbewegung — muss zur Transition im Stylesheet passen. */
const ROLL_MS = 900;

/**
 * Fester Satzanfang, rollende Schlusswörter.
 * Das erste Wort hängt dupliziert am Ende, damit das Karussell endlos
 * in eine Richtung läuft statt am Listenende zurückzuspringen.
 */
@Component({
  selector: 'app-question-roll',
  template: `
    <span class="lead">{{ lead() }}</span>

    <span class="viewport" [class.viewport--snap]="snap()" [style.--i]="index()" aria-hidden="true">
      <span class="stack">
        @for (tail of loop(); track $index) {
          <span class="row"
            ><span class="tail accent">{{ tail }}</span></span
          >
        }
      </span>
    </span>

    <span class="sr">{{ lead() }} {{ tails().join(' ' + lead() + ' ') }}</span>
  `,
  styles: `
    /**
     * Gesetzt wie die übrigen Abschnittstitel (.display--sm): erste Zeile sans,
     * zweite kursiv in gleicher Größe. Nur dass die zweite hier durchrollt.
     */
    :host {
      --row: 1.2em;
      display: grid;
      font-size: var(--display-sm);
      line-height: 0.86;
    }

    .sr {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
    }

    .lead {
      display: block;
      white-space: nowrap;
      font-weight: 500;
      font-size: 1em;
      line-height: 0.86;
      letter-spacing: -0.035em;
      color: var(--fg-strong);
    }

    /**
     * Das Fenster ist höher als die Zeile, sonst würden Umlaute und Unterlängen
     * im Ruhezustand beschnitten. Der negative Rand holt den Zeilenabstand
     * wieder auf das Maß der zweizeiligen Titel zurück.
     */
    .viewport {
      display: block;
      height: var(--row);
      margin-top: -0.17em;
      overflow: hidden;
      /* Seitlich Luft lassen, damit nichts an den Kanten abgeschnitten wird. */
      clip-path: inset(0 -8% 0 -4%);
    }

    .stack {
      display: flex;
      flex-direction: column;
      transform: translateY(calc(var(--i, 0) * -1 * var(--row)));
      transition: transform 0.9s var(--ease-in-out);
    }

    .viewport--snap .stack {
      transition: none;
    }

    .row {
      display: flex;
      flex: none;
      align-items: center;
      height: var(--row);
    }

    /* Kursive Serif wie die zweite Zeile aller anderen Abschnittstitel. */
    .tail {
      white-space: nowrap;
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 1em;
      font-weight: 400;
      line-height: 1;
      letter-spacing: -0.02em;
    }

    @media (prefers-reduced-motion: reduce) {
      .stack {
        transition: none;
      }
    }
  `,
})
export class QuestionRoll {
  readonly lead = input.required<string>();
  readonly tails = input.required<readonly string[]>();
  readonly interval = input(2600, { transform: numberAttribute });

  protected readonly index = signal(0);
  protected readonly snap = signal(false);
  protected readonly loop = computed(() => {
    const tails = this.tails();
    return tails.length > 1 ? [...tails, tails[0]] : tails;
  });

  constructor() {
    const zone = inject(NgZone);
    const motion = inject(MotionPreference);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (motion.reduced() || this.tails().length < 2) return;

      let resetTimer = 0;

      const timer = window.setInterval(() => {
        if (document.hidden) return;

        zone.run(() => {
          const total = this.tails().length;
          const next = this.index() + 1;
          this.index.set(next);

          if (next < total) return;

          // Auf dem Duplikat angekommen: unsichtbar zurück auf Position null.
          resetTimer = window.setTimeout(() => {
            zone.run(() => {
              this.snap.set(true);
              this.index.set(0);
              requestAnimationFrame(() => zone.run(() => this.snap.set(false)));
            });
          }, ROLL_MS);
        });
      }, this.interval());

      destroyRef.onDestroy(() => {
        window.clearInterval(timer);
        window.clearTimeout(resetTimer);
      });
    });
  }
}
