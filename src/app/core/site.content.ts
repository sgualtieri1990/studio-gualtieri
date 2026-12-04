/**
 * Zentrale Inhaltsquelle.
 * Pitch-Seite + austauschbare Showcases für Cold Outreach.
 */

export interface PitchStep {
  index: string;
  title: string;
  body: string;
}

/** Eine Disziplin im Abschnitt „Was ich mache“. */
export interface Discipline {
  index: string;
  title: string;
  body: string;
}

export interface Showcase {
  slug: string;
  business: string;
  city: string;
  /** Aktuelle Website des Betriebs — wird als „vorher“ verlinkt. */
  currentUrl: string;
  /** Optionaler Link zum fertigen Prototyp (Figma, Staging, …). */
  prototypeUrl?: string;
  seed: number;
  palette: 'citron' | 'cobalt' | 'blush' | 'mono';
  hook: string;
  offer: string;
}

export interface LegalSection {
  id: string;
  label: string;
  blocks: { heading: string; body: string[] }[];
}

/** Steht vor `site`, damit die Adresse nur an einer Stelle gepflegt wird. */
const email = 'email@stefano-gualtieri.info';

export const site = {
  /** Marke im UI — kurz, laut, merkbar. */
  brand: 'SG Lab',
  /** Juristischer Name für Impressum & Copyright. */
  name: 'Stefano Gualtieri',
  monogram: 'SG',
  role: 'Art Designer für Web & Software',
  location: 'Vohwinkel',
  region: 'Bergisches Land',
  origin: 'Aus Vohwinkel — der schönsten Ecke des Bergischen Lands.',
  address: ['Ohligser Str. 22', '42329 Wuppertal', 'Deutschland'],
  timezone: 'Europe/Berlin',
  email,
  since: 2019,
  /** Der Absatz im Hero, direkt unter dem Namenszug. */
  intro:
    'Ich gestalte Oberflächen, die man nicht vergisst — vom ersten Strich bis zum letzten Pixel im Code. Deine Seite gibt es danach genau einmal auf der Welt.',
  disciplinesLabel: 'Was ich mache',
  disciplines: [
    {
      index: '01',
      title: 'Art Direction',
      body: 'Farbe, Typografie, Bildsprache, Rhythmus. Der Ton, in dem eine Marke spricht — und der Grund, warum man hinsieht.',
    },
    {
      index: '02',
      title: 'Web Design',
      body: 'Seiten, die tragen: Aufbau, Bewegung, Detail. Entworfen für den Bildschirm, auf dem sie am Ende steht.',
    },
    {
      index: '03',
      title: 'Interface Design',
      body: 'Software, die sich selbst erklärt. Klare Wege, ruhige Flächen, keine Sackgassen — auch wenn es fachlich kompliziert wird.',
    },
    {
      index: '04',
      title: 'Design im Code',
      body: 'Ich bleibe bis zum Ende dabei. Was ich zeichne, baue ich auch: Angular, TypeScript, CSS. Kein Übersetzungsverlust.',
    },
  ] satisfies Discipline[],
  /**
   * Bleibt stehen, während die Schlusswörter durchrollen.
   * Gesetzt wie die übrigen Abschnittstitel: erste Zeile sans, zweite kursiv.
   */
  questionLead: 'Deine Seite',
  questionTails: ['ist hässlich?', 'ist alt?', 'wie alle anderen?'],
  formNameLabel: 'Dein Name',
  formNamePlaceholder: 'Vor- und Nachname',
  formMailLabel: 'Deine E-Mail',
  formMailPlaceholder: 'name@betrieb.de',
  formLabel: 'Link zu deiner Seite',
  formPlaceholder: 'deine-seite.de',
  formCta: 'Schick sie rüber',
  formSending: 'Wird gesendet …',
  formSent: 'Angekommen. Ich sehe mir deine Seite an und melde mich per Mail.',
  formNote:
    'Ein Link von dir, ein Prototyp von mir. Kostenlos, echt und klickbar — die schönste Version deiner Seite.',
  /** Beschriftung des Hero-Buttons, der zum Formular springt. */
  formJumpLabel: 'Link schicken',
  /** Wird durchgestrichen — was es bei mir nicht gibt. */
  rejects: ['Template', 'Baukasten', 'Copy & Paste', 'Schon gesehen', 'Von der Stange'],
  flowLabel: 'So funktioniert’s',
  steps: [
    {
      index: '01',
      title: 'Ich schick dir den Link',
      body: 'Eine URL mit der schönsten Version deiner Seite — als fertigen Prototyp.',
    },
    {
      index: '02',
      title: 'Gefällt sie dir?',
      body: 'Dann kannst du sie haben.',
    },
  ] satisfies PitchStep[],
  socials: [
    { label: 'GitHub', url: 'https://github.com/sgualtieri1990' },
    { label: 'Mail', url: `mailto:${email}` },
  ],
} as const;

/** Personalisierte Pitch-Seiten: /fuer/:slug an den Betrieb schicken. */
export const showcases: Showcase[] = [
  {
    slug: 'tierpsychologie-hagemeister',
    business: 'Tierpsychologie Hagemeister',
    city: 'Main-Taunus-Gebiet',
    currentUrl: 'https://www.tierpsychologe-hagemeister.de/',
    prototypeUrl: '/portfolio/tierpsychologie-hagemeister',
    seed: 24,
    palette: 'citron',
    hook: 'Für ein entspanntes Miteinander — und eine Website, die genauso viel Herz zeigt.',
    offer: 'Gefällt dir die Richtung? Gemeinsam machen wir aus dem Entwurf deine neue Website.',
  },
  {
    slug: 'beispiel-pizzeria',
    business: 'Pizzeria Romano',
    city: 'Vohwinkel',
    currentUrl: 'https://example.com',
    seed: 12,
    palette: 'blush',
    hook: 'So sieht deine Seite heute aus. Darunter: wie sie aussehen sollte.',
    offer: 'Wenn dir der Prototyp gefällt, bauen wir ihn fertig — Angebot folgt nur dann.',
  },
  {
    slug: 'beispiel-handwerk',
    business: 'Meisterbetrieb Keller',
    city: 'Solingen',
    currentUrl: 'https://example.com',
    seed: 37,
    palette: 'cobalt',
    hook: 'Deine Seite erzählt nicht, was du kannst. Der Prototyp schon.',
    offer: 'Passt der Look — sprechen wir über Umsetzung und Preis. Sonst war’s umsonst.',
  },
];

/**
 * Impressum und Datenschutz als Abschnitte im One-Pager.
 * Name, Anschrift und Mail sind echt. Keine Telefonnummer — Kontakt nur per Mail.
 * Bewusst nicht hier: die Steuer-Identifikationsnummer. § 5 DDG verlangt nur
 * eine Umsatzsteuer- oder Wirtschafts-Identifikationsnummer, und die gibt es
 * beim Kleinunternehmer nicht.
 */
export const legalSections: LegalSection[] = [
  {
    id: 'impressum',
    label: 'Impressum',
    blocks: [
      {
        heading: 'Angaben gemäß § 5 DDG',
        body: [`${site.name}, ${site.role}`, site.address.join(', ')],
      },
      {
        heading: 'Kontakt',
        body: [`E-Mail: ${site.email}`],
      },
      {
        heading: 'Verantwortlich für den Inhalt',
        body: [`${site.name}, Anschrift wie oben`],
      },
      {
        heading: 'Umsatzsteuer',
        body: [
          'Als Kleinunternehmer im Sinne des § 19 Abs. 1 UStG wird keine Umsatzsteuer berechnet und in Rechnungen nicht ausgewiesen.',
        ],
      },
      {
        heading: 'Haftung für Inhalte und Links',
        body: [
          'Die Inhalte dieser Seite werden mit Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität kann ich jedoch keine Gewähr übernehmen.',
          'Für die Inhalte verlinkter externer Seiten sind ausschließlich deren Betreiber verantwortlich.',
        ],
      },
      {
        heading: 'Urheberrecht',
        body: ['Gestaltung, Texte und Code dieser Seite sind urheberrechtlich geschützt.'],
      },
    ],
  },
  {
    id: 'datenschutz',
    label: 'Datenschutz',
    blocks: [
      {
        heading: 'Verantwortlicher',
        body: [`${site.name}, ${site.address.join(', ')}`, `E-Mail: ${site.email}`],
      },
      {
        heading: 'Kein Tracking, keine Cookies',
        body: [
          'Diese Seite setzt keine Cookies, bindet keine Analyse-Dienste ein und erstellt keine Nutzerprofile. Es wird nichts in deinem Browser gespeichert.',
        ],
      },
      {
        heading: 'Schriften',
        body: [
          'Die Schriften dieser Seite werden beim Aufruf von Google Fonts (Google Ireland Limited, Dublin) geladen. Dabei wird die IP-Adresse deines Geräts an Google übertragen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO — die einheitliche Darstellung der Seite.',
        ],
      },
      {
        heading: 'Server-Logfiles',
        body: [
          'Beim Aufruf verarbeitet der Hoster technisch notwendige Zugriffsdaten (IP, Zeitpunkt, Datei, Datenmenge, Browsertyp) nach Art. 6 Abs. 1 lit. f DSGVO und löscht sie nach kurzer Zeit.',
        ],
      },
      {
        heading: 'Kontaktaufnahme und Formular',
        body: [
          'Über das Formular übermittelst du deinen Namen, deine E-Mail-Adresse und den Link zu deiner Seite. Die Angaben werden vom Server dieser Seite per E-Mail an mich weitergeleitet und ausschließlich zur Bearbeitung deiner Anfrage genutzt — Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO. Eine Datenbank gibt es nicht; die Angaben liegen nur in meinem Postfach und werden gelöscht, sobald der Kontakt erledigt ist.',
          'Das Gleiche gilt, wenn du mir direkt eine Mail schreibst.',
        ],
      },
      {
        heading: 'Deine Rechte',
        body: [
          'Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch — eine Mail genügt. Außerdem kannst du dich bei der zuständigen Aufsichtsbehörde beschweren.',
        ],
      },
    ],
  },
];

export const navLinks = [
  { label: 'Was ich mache', fragment: 'arbeit' },
  { label: 'Prototyp', fragment: 'prototyp' },
  { label: 'Mehrwert', fragment: 'mehrwert' },
  { label: 'Kontakt', fragment: 'kontakt' },
] as const;

export function showcaseBySlug(slug: string): Showcase | undefined {
  return showcases.find((item) => item.slug === slug);
}
