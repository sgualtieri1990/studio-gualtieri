import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  NgZone,
} from '@angular/core';
import { clamp, MotionPreference } from '../../core/motion';

/** Maße des Hintergrundfotos — Grundlage für die Cover-Rechnung. */
const PHOTO_W = 1537;
const PHOTO_H = 1023;

/** Lage der Lampe im Foto, als Anteil von Breite und Höhe. */
const LAMP_X = 0.885;
const LAMP_Y = 0.25;

/** Wie stark eine Mausbewegung das Licht aufschreckt (Pixel pro Vollausschlag). */
const NUDGE = 240;
/** Wie schnell die Unruhe wieder abklingt (pro Bild). */
const CALM = 0.93;

/** Anteil aus einem Prozentwert von `object-position`; sonst mittig. */
const share = (value: string | undefined): number =>
  value?.endsWith('%') ? parseFloat(value) / 100 : 0.5;

/**
 * Der Raum hinter der Seite.
 *
 * Das Foto liegt bildschirmfüllend hinter allem, darüber ein Schleier für die
 * Lesbarkeit. Der Schein der Lampe wird als eigene Ebene an der Stelle
 * gezeichnet, an der die Lampe im Foto steht — deshalb rechnet die Komponente
 * die Bildlage bei jeder Größenänderung neu aus.
 *
 * Bewegt sich die Maus, gerät das Licht ins Flackern und beruhigt sich wieder.
 * Beim Scrollen sinkt der Raum ins Dunkel, nur der Schein bleibt.
 */
@Component({
  selector: 'app-ambience',
  template: `
    <img
      class="photo"
      src="media/portrait.jpg"
      alt=""
      aria-hidden="true"
      fetchpriority="high"
      decoding="async"
    />
    <div class="tint" aria-hidden="true"></div>
    <div class="dim" aria-hidden="true"></div>
    <div class="lamp" aria-hidden="true"></div>
    <div class="grain" aria-hidden="true"></div>
  `,
  styleUrl: './ambience.scss',
})
export class Ambience {
  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const zone = inject(NgZone);
    const motion = inject(MotionPreference);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      let frame = 0;
      let energy = 0;
      let phase = 0;
      let lastX = 0;
      let lastY = 0;
      let tracking = false;
      let resizeTimer = 0;

      const set = (name: string, value: string) => host.style.setProperty(name, value);

      const photo = host.querySelector<HTMLImageElement>('.photo');

      /**
       * Bildschirmposition der Lampe unter `object-fit: cover`.
       * Der Ausschnitt hängt an `object-position`, das je Bildschirmbreite
       * anders steht — deshalb wird es aus dem Stylesheet gelesen.
       */
      const placeLamp = () => {
        const w = host.clientWidth;
        const h = host.clientHeight;
        if (!w || !h || !photo) return;

        const [rawX, rawY] = getComputedStyle(photo).objectPosition.split(' ');
        const fx = share(rawX);
        const fy = share(rawY);

        const scale = Math.max(w / PHOTO_W, h / PHOTO_H);
        const shownW = PHOTO_W * scale;
        const shownH = PHOTO_H * scale;

        set('--lamp-x', `${((w - shownW) * fx + LAMP_X * shownW).toFixed(1)}px`);
        set('--lamp-y', `${((h - shownH) * fy + LAMP_Y * shownH).toFixed(1)}px`);
      };

      /* Zwei unharmonische Wellen ergeben ein unruhiges, nie regelmäßiges Glühen. */
      const step = () => {
        energy *= CALM;

        if (energy < 0.004) {
          energy = 0;
          set('--lamp-energy', '0');
          set('--lamp-flicker', '1');
          frame = 0;
          return;
        }

        phase += 0.42;
        const wobble = Math.sin(phase) * 0.62 + Math.sin(phase * 2.7 + 1.3) * 0.38;

        set('--lamp-energy', energy.toFixed(3));
        set('--lamp-flicker', (1 + energy * wobble * 0.5).toFixed(3));

        frame = requestAnimationFrame(step);
      };

      const wake = () => {
        if (!frame) frame = requestAnimationFrame(step);
      };

      const onMove = (event: PointerEvent) => {
        if (tracking) {
          const travelled = Math.hypot(event.clientX - lastX, event.clientY - lastY);
          energy = clamp(energy + travelled / NUDGE, 0, 1);
          wake();
        }
        lastX = event.clientX;
        lastY = event.clientY;
        tracking = true;
      };

      /* Je weiter man scrollt, desto dunkler wird der Raum. */
      const onScroll = () => {
        const reach = Math.max(1, window.innerHeight * 0.85);
        set('--dim', clamp(window.scrollY / reach, 0, 1).toFixed(3));
      };

      const onResize = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(placeLamp, 150);
      };

      zone.runOutsideAngular(() => {
        placeLamp();
        onScroll();

        window.addEventListener('resize', onResize, { passive: true });
        window.addEventListener('scroll', onScroll, { passive: true });

        if (!motion.reduced()) {
          window.addEventListener('pointermove', onMove, { passive: true });
        }
      });

      destroyRef.onDestroy(() => {
        if (frame) cancelAnimationFrame(frame);
        window.clearTimeout(resizeTimer);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('pointermove', onMove);
      });
    });
  }
}
