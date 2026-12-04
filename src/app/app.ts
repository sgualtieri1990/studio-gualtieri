import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { Ambience } from './components/ambience/ambience';
import { Cursor } from './components/cursor/cursor';
import { SiteFooter } from './components/footer/site-footer';
import { Nav } from './components/nav/nav';
import { ScrollProgress } from './components/scroll-progress/scroll-progress';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Ambience, Cursor, Nav, ScrollProgress, SiteFooter],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly router = inject(Router);
  private readonly navigation = toSignal(this.router.events.pipe(filter((event) => event instanceof NavigationEnd)));

  protected readonly standaloneShowcase = computed(() => {
    this.navigation();
    let route = this.router.routerState.snapshot.root;
    while (route.firstChild) route = route.firstChild;
    return route.data['standaloneShowcase'] === true;
  });
}
