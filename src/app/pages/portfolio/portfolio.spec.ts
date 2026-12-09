import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { Portfolio } from './portfolio';

describe('Portfolio navigation', () => {
  it('opens the Nails showcase when its tile is clicked', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/showcases', Portfolio);

    const tile = harness.routeNativeElement!.querySelector<HTMLAnchorElement>('.project--nails')!;
    expect(tile.getAttribute('href')).toBe('/portfolio/nails-by-svetlana');
    tile.click();
    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(TestBed.inject(Router).url).toBe('/portfolio/nails-by-svetlana');
    expect(harness.routeNativeElement?.textContent).toContain('BE SHINY');
  });
});