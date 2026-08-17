import {
  afterNextRender,
  Component,
  DestroyRef,
  inject,
  NgZone,
  signal,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { navLinks, site } from '../../core/site.content';
import { Theme } from '../../core/theme';
import { Magnetic } from '../../directives/magnetic';

@Component({
  selector: 'app-nav',
  imports: [RouterLink, Magnetic],
  templateUrl: './nav.html',
  styleUrl: './nav.scss',
  host: {
    '[attr.data-hidden]': 'hidden()',
    '[attr.data-open]': 'open()',
  },
})
export class Nav {
  protected readonly site = site;
  protected readonly links = navLinks;
  protected readonly theme = inject(Theme);

  protected readonly open = signal(false);
  protected readonly hidden = signal(false);
  protected readonly clock = signal('--:--');

  private readonly zone = inject(NgZone);

  constructor() {
    const router = inject(Router);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const formatter = new Intl.DateTimeFormat('de-DE', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: site.timezone,
      });

      const tick = () => this.clock.set(formatter.format(new Date()));
      tick();
      const timer = window.setInterval(() => this.zone.run(tick), 20_000);

      let lastY = window.scrollY;
      let frame = 0;

      const update = () => {
        frame = 0;
        const y = window.scrollY;
        const goingDown = y > lastY && y > 160;
        lastY = y;
        if (goingDown !== this.hidden() && !this.open()) {
          this.zone.run(() => this.hidden.set(goingDown));
        }
      };

      const onScroll = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };

      const onKey = (event: KeyboardEvent) => {
        if (event.key === 'Escape' && this.open()) this.zone.run(() => this.close());
      };

      this.zone.runOutsideAngular(() => {
        window.addEventListener('scroll', onScroll, { passive: true });
        document.addEventListener('keydown', onKey);
      });

      destroyRef.onDestroy(() => {
        window.clearInterval(timer);
        if (frame) cancelAnimationFrame(frame);
        window.removeEventListener('scroll', onScroll);
        document.removeEventListener('keydown', onKey);
      });
    });

    router.events.subscribe(() => {
      if (this.open()) this.close();
    });
  }

  protected toggleMenu(): void {
    this.open() ? this.close() : this.openMenu();
  }

  protected close(): void {
    this.open.set(false);
    document.body.dataset['lock'] = 'false';
  }

  private openMenu(): void {
    this.open.set(true);
    this.hidden.set(false);
    document.body.dataset['lock'] = 'true';
  }
}
