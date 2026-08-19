import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectArt } from '../../components/project-art/project-art';
import { showcaseBySlug, site } from '../../core/site.content';
import { Magnetic } from '../../directives/magnetic';
import { Reveal } from '../../directives/reveal';

@Component({
  selector: 'app-showcase',
  imports: [RouterLink, ProjectArt, Reveal, Magnetic],
  templateUrl: './showcase.html',
  styleUrl: './showcase.scss',
})
export class ShowcasePage {
  /** Kommt über withComponentInputBinding() aus der Route. */
  readonly slug = input.required<string>();

  protected readonly site = site;
  protected readonly item = computed(() => showcaseBySlug(this.slug()));

  protected offerMailto(): string {
    const item = this.item();
    if (!item) return `mailto:${site.email}`;
    const subject = encodeURIComponent(`Angebot — ${item.business}`);
    const body = encodeURIComponent(
      `Hallo Stefano,\n\nder Prototyp für ${item.business} gefällt mir. Lass uns über das Angebot sprechen.\n`,
    );
    return `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  protected hostLabel(url: string): string {
    return url.replace(/^https?:\/\//, '');
  }
}
