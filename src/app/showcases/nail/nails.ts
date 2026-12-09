import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-nails',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './nails.html',
  styleUrl: './nails.scss',
})
export class Nails {
  constructor(private readonly router: Router) {}

  scrollToCurrentFragment(event: MouseEvent): void {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element).closest('a');
    const url = link?.getAttribute('href');
    if (!url || url !== this.router.url || !url.includes('#')) return;
    document.getElementById(decodeURIComponent(url.split('#')[1]))?.scrollIntoView();
  }
}