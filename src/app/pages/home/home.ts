import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { QuestionRoll } from '../../components/question-roll/question-roll';
import { legalSections, site } from '../../core/site.content';
import { Magnetic } from '../../directives/magnetic';
import { Reveal } from '../../directives/reveal';

/** Nimmt das Formular an und verschickt es per Mail. Liegt in `public/`. */
const ENDPOINT = '/send.php';

type FormState = 'idle' | 'sent' | 'error';

@Component({
  selector: 'app-home',
  imports: [FormsModule, RouterLink, QuestionRoll, Reveal, Magnetic],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly site = site;
  protected readonly legal = legalSections;

  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly url = signal('');
  /** Honigtopf gegen Bots — bleibt bei echten Besuchern leer. */
  protected readonly trap = signal('');

  protected readonly sending = signal(false);
  protected readonly state = signal<FormState>('idle');

  private readonly urlField = viewChild<ElementRef<HTMLInputElement>>('urlField');
  private readonly fragment = toSignal(inject(ActivatedRoute).fragment);

  protected isOpen(id: string): boolean {
    return this.fragment() === id;
  }

  /**
   * Der Hero-Button springt nicht nur zum Formular, sondern setzt den Cursor
   * gleich ins Link-Feld — sonst muss man nach dem Scrollen erst suchen.
   */
  protected toForm(event: Event): void {
    const field = this.urlField()?.nativeElement;
    if (!field) return;

    event.preventDefault();
    field.scrollIntoView({ block: 'center' });
    field.focus({ preventScroll: true });
  }

  protected async submit(): Promise<void> {
    if (this.sending()) return;

    const name = this.name().trim();
    const email = this.email().trim();
    const url = this.withScheme(this.url().trim());

    if (!name || !email || !url) {
      this.state.set('error');
      return;
    }

    this.sending.set(true);
    this.state.set('idle');

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, url, company: this.trap() }),
      });

      // Nicht nur auf den Status hören: der Dev-Server antwortet auf
      // unbekannte Pfade mit index.html und täuschte sonst Erfolg vor.
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) throw new Error(String(response.status));

      this.state.set('sent');
      this.name.set('');
      this.email.set('');
      this.url.set('');
    } catch {
      this.state.set('error');
    } finally {
      this.sending.set(false);
    }
  }

  /** „deine-seite.de“ ist keine gültige URL — das Schema fehlt nur im Kopf. */
  private withScheme(value: string): string {
    if (!value) return '';
    return /^https?:\/\//i.test(value) ? value : `https://${value}`;
  }
}
