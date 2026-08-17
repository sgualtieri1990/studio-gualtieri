import { Injectable, signal } from '@angular/core';

export type ThemeName = 'ink' | 'paper';

const STORAGE_KEY = 'sg-theme';

@Injectable({ providedIn: 'root' })
export class Theme {
  readonly current = signal<ThemeName>(this.initial());

  constructor() {
    this.apply(this.current());
  }

  toggle(): void {
    const next: ThemeName = this.current() === 'ink' ? 'paper' : 'ink';
    this.current.set(next);
    this.apply(next);
    localStorage.setItem(STORAGE_KEY, next);
  }

  private initial(): ThemeName {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'paper' || stored === 'ink' ? stored : 'ink';
  }

  private apply(theme: ThemeName): void {
    document.documentElement.dataset['theme'] = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'ink' ? '#0a0a0b' : '#f2efe6');
  }
}
