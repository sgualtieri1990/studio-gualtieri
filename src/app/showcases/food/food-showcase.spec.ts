import { TestBed } from '@angular/core/testing';
import { FoodShowcase } from './food-showcase';

describe('FoodShowcase', () => {
  it('switches concepts and resets the menu filter', async () => {
    await TestBed.configureTestingModule({ imports: [FoodShowcase] }).compileComponents();
    const fixture = TestBed.createComponent(FoodShowcase);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const filters = element.querySelectorAll<HTMLButtonElement>('.filters button');
    filters[2].click();
    fixture.detectChanges();
    expect(element.querySelectorAll('.dish').length).toBe(1);
    expect(element.querySelector('.dish')?.textContent).toContain('Sora Spritz');

    element.querySelectorAll<HTMLButtonElement>('.concept-switcher button')[1].click();
    fixture.detectChanges();
    expect(element.querySelector('h1')?.textContent).toContain('Schlürfen');
    expect(element.querySelectorAll('.dish').length).toBe(3);
    expect(filters[0].getAttribute('aria-pressed')).toBe('true');
    expect(element.querySelectorAll<HTMLButtonElement>('.concept-switcher button')[1].getAttribute('aria-pressed')).toBe('true');
  });
});
