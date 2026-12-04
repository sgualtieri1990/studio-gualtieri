import { TestBed } from '@angular/core/testing';
import { CustomerPage } from './customer';

describe('CustomerPage', () => {
  it('öffnet die Vorschau ohne Zugangsdaten und meldet wieder ab', async () => {
    await TestBed.configureTestingModule({ imports: [CustomerPage] }).compileComponents();
    const fixture = TestBed.createComponent(CustomerPage);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('form')).not.toBeNull();
    expect(element.textContent).not.toContain('Portfolio & Preise');
    element.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    fixture.detectChanges();

    expect(element.textContent).toContain('Portfolio & Preise');
    expect(element.querySelector('a[download]')?.getAttribute('href')).toBe('/kataloge/binde-muster.txt');
    element.querySelector('button')!.click();
    fixture.detectChanges();
    expect(element.querySelector('form')).not.toBeNull();
  });
});