import { Injectable, signal } from '@angular/core';

/**
 * Beobachtet `prefers-reduced-motion`. Jede Animation im Projekt fragt hier nach,
 * bevor sie eine Schleife startet.
 */
@Injectable({ providedIn: 'root' })
export class MotionPreference {
  private readonly query =
    typeof window !== 'undefined' && 'matchMedia' in window
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;

  readonly reduced = signal(this.query?.matches ?? false);

  constructor() {
    this.query?.addEventListener('change', (event) => this.reduced.set(event.matches));
  }
}

export const lerp = (from: number, to: number, amount: number): number =>
  from + (to - from) * amount;

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);
