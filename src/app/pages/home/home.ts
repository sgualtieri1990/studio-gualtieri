import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CountUp } from '../../components/count-up/count-up';
import { Marquee } from '../../components/marquee/marquee';
import { ProjectArt } from '../../components/project-art/project-art';
import { WordRoll } from '../../components/word-roll/word-roll';
import { WorksRail } from '../../components/works-rail/works-rail';
import {
  capabilities,
  legalSections,
  processSteps,
  projects,
  site,
} from '../../core/site.content';
import { Magnetic } from '../../directives/magnetic';
import { Reveal } from '../../directives/reveal';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Marquee, WorksRail, WordRoll, CountUp, ProjectArt, Reveal, Magnetic],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly site = site;
  protected readonly projects = projects;
  protected readonly capabilities = capabilities;
  protected readonly steps = processSteps;
  protected readonly legal = legalSections;

  /** Öffnet den passenden Rechtstext, wenn er per Anker angesprungen wird. */
  private readonly fragment = toSignal(inject(ActivatedRoute).fragment);

  protected readonly roles = [
    'Interfaces',
    'Design-Systeme',
    'Web-Anwendungen',
    'Prototypen',
    'Details',
  ];

  protected readonly copied = signal(false);

  protected isOpen(id: string): boolean {
    return this.fragment() === id;
  }

  protected async copyMail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(site.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2200);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }
}
