import { Component, computed, signal } from '@angular/core';

type Category = 'Alles' | 'Küche' | 'Drinks';

interface Concept {
  name: string;
  kind: string;
  city: string;
  headline: string;
  accent: string;
  description: string;
  image: string;
  imageAlt: string;
  hours: string;
  dishes: { category: Exclude<Category, 'Alles'>; name: string; detail: string; price: string }[];
}

@Component({
  selector: 'app-food-showcase',
  standalone: true,
  templateUrl: './food-showcase.html',
  styleUrl: './food-showcase.scss',
})
export class FoodShowcase {
  protected readonly concepts: Concept[] = [
    {
      name: 'SORA', kind: 'Modernes Bistro', city: 'Berlin', headline: 'Gutes Essen.', accent: 'Gute Zeit.',
      description: 'Ein bisschen laut, ziemlich lecker und immer für einen Abend mehr zu haben.',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=85',
      imageAlt: 'Liebevoll angerichtetes Essen auf einem Restauranttisch', hours: 'Di–So · ab 17 Uhr',
      dishes: [
        { category: 'Küche', name: 'Burrata & Steinobst', detail: 'Basilikum · Sauerteig · Olivenöl', price: '14' },
        { category: 'Küche', name: 'Ravioli der Saison', detail: 'Salbeibutter · Zitrone · Parmesan', price: '22' },
        { category: 'Drinks', name: 'Sora Spritz', detail: 'Rhabarber · Rosmarin · Prickelndes', price: '11' },
      ],
    },
    {
      name: 'MISO CLUB', kind: 'Noodle Bar', city: 'Hamburg', headline: 'Schlürfen', accent: 'erwünscht.',
      description: 'Heiße Bowls, kalte Drinks und große Liebe für alles, was glücklich macht.',
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1600&q=85',
      imageAlt: 'Eine Schale dampfender Ramen mit frischen Zutaten', hours: 'Mo–Sa · 12–22 Uhr',
      dishes: [
        { category: 'Küche', name: 'Miso Ramen', detail: 'Pilze · Sesam · Frühlingszwiebel', price: '16' },
        { category: 'Küche', name: 'Knusprige Gyoza', detail: 'Gemüse · Chili-Crunch · Ponzu', price: '9' },
        { category: 'Drinks', name: 'Yuzu Fizz', detail: 'Yuzu · Soda · Minze', price: '7' },
      ],
    },
    {
      name: 'DAYBREAK', kind: 'Café & Brunch', city: 'München', headline: 'Morgen kann', accent: 'so schön sein.',
      description: 'Kaffee in der Sonne, Brunch mit Freunden und noch ein bisschen länger bleiben.',
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1600&q=85',
      imageAlt: 'Ein sonniges Café mit gedeckten Tischen', hours: 'Täglich · 9–17 Uhr',
      dishes: [
        { category: 'Küche', name: 'Cloud Pancakes', detail: 'Beeren · Ahornsirup · Vanille', price: '15' },
        { category: 'Küche', name: 'Grünes Sauerteigbrot', detail: 'Avocado · Kräuter · Zitrone', price: '13' },
        { category: 'Drinks', name: 'Iced Matcha', detail: 'Haferdrink · Matcha · Eis', price: '6' },
      ],
    },
  ];
  protected readonly categories: Category[] = ['Alles', 'Küche', 'Drinks'];
  protected readonly selectedIndex = signal(0);
  protected readonly category = signal<Category>('Alles');
  protected readonly concept = computed(() => this.concepts[this.selectedIndex()]);
  protected readonly dishes = computed(() => {
    const category = this.category();
    return this.concept().dishes.filter((dish) => category === 'Alles' || dish.category === category);
  });

  protected selectConcept(index: number): void {
    this.selectedIndex.set(index);
    this.category.set('Alles');
  }
}
