import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectArt } from '../../components/project-art/project-art';
import { nextProject, projectBySlug, site } from '../../core/site.content';
import { Magnetic } from '../../directives/magnetic';
import { Reveal } from '../../directives/reveal';

@Component({
  selector: 'app-work-detail',
  imports: [RouterLink, ProjectArt, Reveal, Magnetic],
  templateUrl: './work-detail.html',
  styleUrl: './work-detail.scss',
})
export class WorkDetail {
  /** Kommt über `withComponentInputBinding()` direkt aus der Route. */
  readonly slug = input.required<string>();

  protected readonly site = site;
  protected readonly project = computed(() => projectBySlug(this.slug()));
  protected readonly next = computed(() => nextProject(this.slug()));

  protected readonly chapters = computed(() => {
    const project = this.project();
    if (!project) return [];
    return [
      { label: 'Ausgangslage', text: project.challenge },
      { label: 'Ansatz', text: project.approach },
      { label: 'Ergebnis', text: project.outcome },
    ];
  });
}
