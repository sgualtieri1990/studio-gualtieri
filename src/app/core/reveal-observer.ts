import { Injectable } from '@angular/core';

type RevealHandler = () => void;

/**
 * Ein einziger IntersectionObserver für alle Reveal-Elemente der Seite.
 * Elemente melden sich an und werden nach dem ersten Auftauchen wieder abgemeldet.
 */
@Injectable({ providedIn: 'root' })
export class RevealObserver {
  private readonly handlers = new Map<Element, RevealHandler>();

  private readonly observer =
    typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              this.handlers.get(entry.target)?.();
              this.unobserve(entry.target);
            }
          },
          { rootMargin: '0px 0px -12% 0px', threshold: 0.15 },
        );

  observe(element: Element, handler: RevealHandler): void {
    if (!this.observer) {
      handler();
      return;
    }

    /**
     * Was beim Aufschlag schon im Bild steht, gibt es nichts zu enthüllen —
     * sonst bliebe der untere Rand der ersten Ansicht unsichtbar, weil ihn der
     * negative `rootMargin` des Beobachters absichtlich ausspart.
     */
    if (element.getBoundingClientRect().top < window.innerHeight) {
      handler();
      return;
    }

    this.handlers.set(element, handler);
    this.observer.observe(element);
  }

  unobserve(element: Element): void {
    this.handlers.delete(element);
    this.observer?.unobserve(element);
  }
}
