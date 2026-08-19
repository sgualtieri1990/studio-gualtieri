import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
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
export class App {}
