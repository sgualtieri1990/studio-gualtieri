import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { Nails } from './nails';

describe('Nails offers navigation', () => {
  it('shows offers on the main page and redirects the old offers URL', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/portfolio/nails-by-svetlana', Nails);

    expect(harness.routeNativeElement!.querySelector<HTMLAnchorElement>('nav a')!.getAttribute('href')).toBe('/portfolio/nails-by-svetlana#angebote');
    expect(harness.routeNativeElement!.querySelectorAll('#angebote .offer-card').length).toBe(3);
    expect(harness.routeNativeElement!.textContent).toContain('45,50 €');
    expect(harness.routeNativeElement!.querySelector<HTMLAnchorElement>('.offer-card a')!.getAttribute('href'))
      .toBe('/portfolio/nails-by-svetlana#wunschtermin');
    await harness.navigateByUrl('/portfolio/nails-by-svetlana/angebot', Nails);
    expect(TestBed.inject(Router).url).toBe('/portfolio/nails-by-svetlana#angebote');
  });

  it('keeps the showcase route when opening the new customer offers', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/portfolio/nails-by-svetlana', Nails);

    const link = harness.routeNativeElement!.querySelector<HTMLAnchorElement>('.services .button')!;
    expect(new URL(link.href).pathname).toBe('/portfolio/nails-by-svetlana');
    expect(new URL(link.href).hash).toBe('#angebote');
    link.click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/portfolio/nails-by-svetlana#angebote');
  });

  it('navigates every internal link to an existing section and scrolls again on repeated clicks', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/portfolio/nails-by-svetlana', Nails);
    const page = harness.routeNativeElement!;
    const links = Array.from(page.querySelectorAll<HTMLAnchorElement>('a[href^="/portfolio/nails-by-svetlana#"]'));
    expect(links.length).toBeGreaterThan(0);

    for (const link of links) {
      const url = link.getAttribute('href')!;
      const target = page.querySelector<HTMLElement>('#' + url.split('#')[1]);
      expect(target).withContext(url).not.toBeNull();
      link.click();
      await harness.fixture.whenStable();
      expect(TestBed.inject(Router).url).toBe(url);
      const scroll = jasmine.isSpy(target!.scrollIntoView)
        ? target!.scrollIntoView as jasmine.Spy
        : spyOn(target!, 'scrollIntoView');
      scroll.calls.reset();
      link.click();
      expect(scroll).toHaveBeenCalled();
    }
  });
});