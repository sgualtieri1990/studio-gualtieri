import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  NgZone,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { clamp, MotionPreference } from '../../core/motion';
import { Project, site } from '../../core/site.content';
import { Tilt } from '../../directives/tilt';
import { ProjectArt } from '../project-art/project-art';

/**
 * Projektgalerie, die beim vertikalen Scrollen seitwärts läuft.
 * Unter 900px Breite und bei reduzierter Bewegung wird daraus eine
 * normale, gestapelte Liste — dieselbe Struktur, ohne Choreografie.
 */
@Component({
  selector: 'app-works-rail',
  imports: [RouterLink, ProjectArt, Tilt],
  templateUrl: './works-rail.html',
  styleUrl: './works-rail.scss',
  host: { '[attr.data-mode]': 'mode()' },
})
export class WorksRail {
  readonly projects = input.required<readonly Project[]>();

  protected readonly site = site;
  protected readonly mode = signal<'stack' | 'rail'>('stack');
  protected readonly active = signal(0);
  protected readonly total = computed(() => String(this.projects().length).padStart(2, '0'));
  protected readonly current = computed(() => String(this.active() + 1).padStart(2, '0'));

  private readonly railRef = viewChild.required<ElementRef<HTMLElement>>('rail');
  private readonly viewportRef = viewChild.required<ElementRef<HTMLElement>>('viewport');
  private readonly trackRef = viewChild.required<ElementRef<HTMLElement>>('track');

  constructor() {
    const zone = inject(NgZone);
    const motion = inject(MotionPreference);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const rail = this.railRef().nativeElement;
      const viewport = this.viewportRef().nativeElement;
      const track = this.trackRef().nativeElement;

      let frame = 0;
      let enabled = false;
      let maxShift = 0;

      const measure = () => {
        enabled = window.matchMedia('(min-width: 900px)').matches && !motion.reduced();
        zone.run(() => this.mode.set(enabled ? 'rail' : 'stack'));

        if (!enabled) {
          track.style.transform = '';
          return;
        }
        maxShift = Math.max(track.scrollWidth - viewport.clientWidth, 0);
      };

      const update = () => {
        frame = 0;
        if (!enabled) return;

        const box = rail.getBoundingClientRect();
        const scrollable = box.height - window.innerHeight;
        const progress = scrollable > 0 ? clamp(-box.top / scrollable, 0, 1) : 0;

        track.style.transform = `translate3d(${(-progress * maxShift).toFixed(2)}px, 0, 0)`;

        const index = Math.round(progress * (this.projects().length - 1));
        if (index !== this.active()) zone.run(() => this.active.set(index));
      };

      const onScroll = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };

      const onResize = () => {
        measure();
        onScroll();
      };

      zone.runOutsideAngular(() => {
        measure();
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onResize, { passive: true });
      });

      destroyRef.onDestroy(() => {
        if (frame) cancelAnimationFrame(frame);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
      });
    });
  }
}
