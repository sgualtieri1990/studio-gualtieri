import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { QuestionRoll } from '../../components/question-roll/question-roll';
import { legalSections, site } from '../../core/site.content';
import { Magnetic } from '../../directives/magnetic';
import { Reveal } from '../../directives/reveal';

@Component({
  selector: 'app-home',
  imports: [FormsModule, RouterLink, QuestionRoll, Reveal, Magnetic],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly site = site;
  protected readonly legal = legalSections;
  protected readonly url = signal('');

  private readonly fragment = toSignal(inject(ActivatedRoute).fragment);

  protected isOpen(id: string): boolean {
    return this.fragment() === id;
  }

  protected submit(): void {
    const link = this.url().trim();
    if (!link) return;

    const subject = encodeURIComponent('Prototyp-Anfrage');
    const body = encodeURIComponent(
      `Hallo Stefano,\n\nich hätte gerne einen Prototyp für meine Seite:\n${link}\n`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }
}
