import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { navLinks, site } from '../../core/site.content';
import { Reveal } from '../../directives/reveal';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, Reveal],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.scss',
})
export class SiteFooter {
  protected readonly site = site;
  protected readonly links = navLinks;
  protected readonly year = new Date().getFullYear();

  protected toTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
