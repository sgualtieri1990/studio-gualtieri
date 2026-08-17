/**
 * Zentrale Inhaltsquelle des Portfolios.
 * Alle Texte, Projekte und Kontaktdaten liegen hier — Komponenten bleiben inhaltsfrei.
 */

export interface Project {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  client: string;
  role: string;
  tags: string[];
  /** Steuert die generative Bildsprache der Projektkarte. */
  seed: number;
  palette: 'citron' | 'cobalt' | 'blush' | 'mono';
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  metrics: { value: string; label: string }[];
  stack: string[];
  live?: { label: string; url: string };
}

export interface Capability {
  index: string;
  title: string;
  claim: string;
  body: string;
  items: string[];
}

export interface ProcessStep {
  index: string;
  title: string;
  body: string;
  duration: string;
}

export interface LegalSection {
  id: string;
  label: string;
  blocks: { heading: string; body: string[] }[];
}

export const site = {
  name: 'Stefano Gualtieri',
  monogram: 'SG',
  role: 'Software-Entwickler & Designer',
  location: 'Frankfurt am Main',
  /** Platzhalter — vor dem Livegang durch die echte Anschrift ersetzen. */
  address: ['Musterstraße 1', '60311 Frankfurt am Main', 'Deutschland'],
  timezone: 'Europe/Berlin',
  availability: 'Offen für Projekte ab Q4',
  email: 'hallo@stefanogualtieri.de',
  phone: '+49 151 000 000 00',
  since: 2019,
  manifest:
    'Ich arbeite an der Nahtstelle zwischen Code und Gestaltung. Kein Handoff, keine Übersetzungsverluste — eine Person, die das Interface zeichnet und es anschließend selbst baut.',
  intro:
    'Ich entwickle und gestalte digitale Produkte: von der ersten Skizze über das Design-System bis zum Deployment. Präzises Frontend, ruhige Interfaces, Motion mit Absicht.',
  aboutLead:
    'Ausgebildeter Entwickler, autodidaktischer Gestalter. Seit sechs Jahren baue ich Web-Anwendungen, die nicht nur funktionieren, sondern eine Haltung haben.',
  aboutBody: [
    'Angefangen habe ich mit Backend-Logik und Datenmodellen. Irgendwann wurde mir klar: Die beste Architektur nützt nichts, wenn das Interface im Weg steht. Seitdem verbringe ich genauso viel Zeit in Figma wie in der IDE.',
    'Heute arbeite ich vor allem mit Angular und TypeScript, baue Design-Systeme, die Teams schneller machen, und kümmere mich um die Details, die man erst beim zweiten Blick merkt: Timings, Fokuszustände, Rhythmus im Satz, Ladeverhalten auf schlechtem Netz.',
    'Wenn ich nicht baue, zeichne ich Typografie ab, sammle Plakate und koche zu viel italienisches Essen.',
  ],
  quote:
    'Gutes Interface-Design ist unsichtbar. Gute Software auch. Interessant wird es genau dort, wo beides zusammen eine Haltung entwickelt.',
  facts: [
    { value: '6', suffix: '+', label: 'Jahre in Produktion' },
    { value: '40', suffix: '+', label: 'ausgelieferte Releases' },
    { value: '2', suffix: '', label: 'Disziplinen, eine Person' },
    { value: '100', suffix: '%', label: 'selbst gebaut, kein Template' },
  ],
  socials: [
    { label: 'GitHub', url: 'https://github.com/sgualtieri1990' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/' },
    { label: 'Dribbble', url: 'https://dribbble.com/' },
    { label: 'Mail', url: 'mailto:hallo@stefanogualtieri.de' },
  ],
  ticker: [
    'Angular',
    'TypeScript',
    'Design-Systeme',
    'Interface-Design',
    'Motion',
    'Accessibility',
    'SCSS-Architektur',
    'Prototyping',
    'Performance',
    'Figma',
    'Signals',
    'Canvas & WebGL',
  ],
} as const;

export const capabilities: Capability[] = [
  {
    index: '01',
    title: 'Produkt-Entwicklung',
    claim: 'Vom leeren Repository zum Release',
    body: 'Ich baue vollständige Frontends inklusive Architektur, State-Modell, Routing und Deployment. Sauber getrennte Schichten, damit das Produkt in zwei Jahren noch wartbar ist.',
    items: ['Angular & TypeScript', 'Architektur & State', 'API-Anbindung', 'CI/CD & Deployment'],
  },
  {
    index: '02',
    title: 'Interface-Design',
    claim: 'Gestaltung, die sich selbst erklärt',
    body: 'Layout, Typografie, Farbe, Zustände. Ich entwerfe Screens, die nicht nur im Pitch schön aussehen, sondern mit echten Daten, langen Namen und Fehlerfällen funktionieren.',
    items: ['UI & Layout', 'Typografie-Systeme', 'Design-Tokens', 'Dark & Light'],
  },
  {
    index: '03',
    title: 'Design-Systeme',
    claim: 'Ein Fundament, das Teams beschleunigt',
    body: 'Komponentenbibliotheken mit klaren Regeln und Dokumentation. Einmal richtig gebaut, danach nur noch komponieren statt jedes Mal neu erfinden.',
    items: ['Komponenten-Bibliotheken', 'Token-Pipelines', 'Dokumentation', 'Governance'],
  },
  {
    index: '04',
    title: 'Motion & Craft',
    claim: 'Bewegung mit Begründung',
    body: 'Übergänge, die Orientierung geben statt zu dekorieren. Generative Grafik, Canvas-Kompositionen und Micro-Interaktionen — immer mit Rücksicht auf Performance und reduzierte Bewegung.',
    items: ['Scroll-Choreografie', 'Canvas & Generative Art', 'Micro-Interaktionen', 'Reduced Motion'],
  },
];

export const processSteps: ProcessStep[] = [
  {
    index: '01',
    title: 'Verstehen',
    duration: 'Woche 1',
    body: 'Gespräche, bestehende Systeme, echte Nutzungsdaten. Ich will wissen, wo es weh tut, bevor ich eine Linie zeichne.',
  },
  {
    index: '02',
    title: 'Skizzieren',
    duration: 'Woche 2–3',
    body: 'Struktur vor Schönheit. Grobe Flows, Informationsarchitektur, erste Typo- und Farbrichtung als Moodboard.',
  },
  {
    index: '03',
    title: 'Bauen',
    duration: 'Woche 4–8',
    body: 'Design und Code entstehen parallel im Browser. Wöchentliche Deploys, echtes Klicken statt Klick-Dummy.',
  },
  {
    index: '04',
    title: 'Schärfen',
    duration: 'laufend',
    body: 'Performance, Accessibility, Timings, Randfälle. Der Teil, der aus „fertig“ ein „gut“ macht.',
  },
];

/**
 * Impressum und Datenschutz leben als Abschnitte im One-Pager.
 * Die Texte sind ein tragfähiges Gerüst, aber keine Rechtsberatung —
 * Anschrift, USt-IdNr. und Hoster vor dem Livegang prüfen.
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
        body: [`E-Mail: ${site.email}`, `Telefon: ${site.phone}`],
      },
      {
        heading: 'Verantwortlich für den Inhalt',
        body: [`${site.name}, Anschrift wie oben`],
      },
      {
        heading: 'Haftung für Inhalte und Links',
        body: [
          'Die Inhalte dieser Seite werden mit Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität kann ich jedoch keine Gewähr übernehmen.',
          'Für die Inhalte verlinkter externer Seiten sind ausschließlich deren Betreiber verantwortlich. Zum Zeitpunkt der Verlinkung waren keine Rechtsverstöße erkennbar.',
        ],
      },
      {
        heading: 'Urheberrecht',
        body: [
          'Gestaltung, Texte und Code dieser Seite sind urheberrechtlich geschützt. Projektinhalte werden mit Einverständnis der jeweiligen Auftraggeber gezeigt.',
        ],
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
          'Diese Seite setzt keine Cookies, bindet keine externen Schriften oder Analyse-Dienste ein und erstellt keine Nutzerprofile. Die einzige Speicherung im Browser ist die gewählte Farbstellung (hell oder dunkel) — technisch notwendig für die Anzeige und nicht personenbezogen auswertbar.',
        ],
      },
      {
        heading: 'Server-Logfiles',
        body: [
          'Beim Aufruf der Seite verarbeitet der Hoster technisch notwendige Zugriffsdaten: IP-Adresse, Zeitpunkt, abgerufene Datei, übertragene Datenmenge und Browsertyp. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO — das berechtigte Interesse an sicherem und störungsfreiem Betrieb. Die Daten werden nach kurzer Zeit gelöscht und nicht mit anderen Quellen zusammengeführt.',
        ],
      },
      {
        heading: 'Kontaktaufnahme',
        body: [
          'Schreiben Sie mir eine E-Mail, verarbeite ich Ihre Angaben ausschließlich zur Bearbeitung der Anfrage — Rechtsgrundlage ist Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO. Ich lösche die Korrespondenz, sobald sie nicht mehr benötigt wird und keine gesetzlichen Aufbewahrungsfristen entgegenstehen.',
        ],
      },
      {
        heading: 'Ihre Rechte',
        body: [
          'Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Eine Nachricht an die oben genannte Adresse genügt.',
          'Außerdem können Sie sich bei der für Sie zuständigen Datenschutzaufsichtsbehörde beschweren.',
        ],
      },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: 'sicitalia',
    index: '01',
    title: 'Sicitalia',
    subtitle: 'B2B-Plattform für italienische Feinkost',
    year: '2025',
    client: 'Sicitalia — Gastronomie & Feinkosthandel',
    role: 'Konzept, Design, Entwicklung',
    tags: ['Angular 20', 'B2B', 'Glassmorphism'],
    seed: 12,
    palette: 'blush',
    summary:
      'Digitaler Auftritt und Produktkatalog für einen Feinkost-Großhändler: Kataloge, Terminbuchung und B2B-Registrierung in einer Anwendung.',
    challenge:
      'Der Vertrieb lief über PDF-Anhänge und Telefon. Gastronomen fanden keine Produktinformationen, Termine wurden per Mail hin- und hergeschoben, und der Markenauftritt hatte mit der Qualität der Produkte nichts zu tun.',
    approach:
      'Ein warmes, appetitliches Interface mit ruhiger Typografie und viel Raum für Produktfotografie. Kataloge werden im Browser lesbar statt heruntergeladen, Termine über einen eigenen Picker gebucht. Alle Inhalte kommen aus einer einzigen redaktionellen Datenquelle, damit der Kunde selbst pflegen kann.',
    outcome:
      'Ein Auftritt, der die Marke trägt: Produktkategorien sind in wenigen Klicks erfassbar, Anfragen kommen strukturiert an, und der Vertrieb hat endlich einen Link statt eines Anhangs.',
    metrics: [
      { value: '7', label: 'Seiten & Flows' },
      { value: '1', label: 'redaktionelle Datenquelle' },
      { value: '<1s', label: 'First Contentful Paint' },
    ],
    stack: ['Angular 20', 'Standalone Components', 'SCSS', 'Vercel'],
  },
  {
    slug: 'immobilienportal',
    index: '02',
    title: 'Objektverwaltung',
    subtitle: 'Verwaltungsportal für Immobilienbestände',
    year: '2025',
    client: 'Immobilienverwaltung',
    role: 'Frontend-Architektur & UI',
    tags: ['Dashboards', 'Datenmodell', 'Rollen'],
    seed: 37,
    palette: 'cobalt',
    summary:
      'Ein Arbeitswerkzeug für Verwalter: Objekte, Einheiten, Mietverhältnisse und Dokumente in einer Oberfläche, die täglich stundenlang benutzt wird.',
    challenge:
      'Bestandsdaten lagen in Tabellen, Mails und Aktenordnern. Jede Auskunft kostete Suchzeit. Gleichzeitig durfte die Oberfläche keine Schulung brauchen.',
    approach:
      'Dichte, aber ruhige Tabellenansichten mit klarer Hierarchie, konsequente Tastaturbedienung und ein Rollenmodell, das nur zeigt, was jemand tatsächlich braucht. Datenlast wird virtualisiert geladen, damit große Bestände flüssig bleiben.',
    outcome:
      'Auskünfte, die vorher Minuten dauerten, sind jetzt zwei Klicks weit weg. Das Team pflegt Daten freiwillig, weil das Erfassen schneller geht als die Notiz auf Papier.',
    metrics: [
      { value: '3', label: 'Rollen & Rechtestufen' },
      { value: '10k+', label: 'Datensätze flüssig' },
      { value: '0', label: 'Schulungstage nötig' },
    ],
    stack: ['Angular', 'TypeScript', 'RxJS', 'Design-Tokens'],
  },
  {
    slug: 'insolvenzakte',
    index: '03',
    title: 'Aktenlauf',
    subtitle: 'Fallmanagement für Insolvenzverwaltung',
    year: '2024',
    client: 'Insolvenzverwaltung',
    role: 'Konzept & Entwicklung',
    tags: ['Prozesse', 'Dokumente', 'Fristen'],
    seed: 61,
    palette: 'mono',
    summary:
      'Digitale Fallakte mit Fristenkontrolle: Verfahren, Beteiligte, Schriftsätze und Termine entlang eines klaren Prozesses.',
    challenge:
      'Fristen sind hier kein Komfortthema, sondern Haftungsrisiko. Die bestehende Ablage konnte nicht anzeigen, was als Nächstes fällig ist.',
    approach:
      'Der Prozess wurde zur Navigationsstruktur: Jedes Verfahren zeigt seinen Status als Zeitachse, offene Fristen stehen vor allem anderen. Strenge, fast dokumentarische Gestaltung — Grautöne, Monospace für Aktenzeichen, keine Ablenkung.',
    outcome:
      'Kein Verfahren fällt mehr durchs Raster. Die Zeitachse ersetzt die Statusrunde, weil alle Beteiligten denselben Stand sehen.',
    metrics: [
      { value: '100%', label: 'Fristen sichtbar' },
      { value: '4', label: 'Prozessphasen' },
      { value: '1', label: 'Wahrheit pro Akte' },
    ],
    stack: ['Angular', 'Formulare & Validierung', 'PDF-Pipeline'],
  },
  {
    slug: 'atlas',
    index: '04',
    title: 'Atlas',
    subtitle: 'Design-System und Token-Pipeline',
    year: '2024',
    client: 'Internes Studio-Projekt',
    role: 'Design-Systems-Arbeit',
    tags: ['Tokens', 'Komponenten', 'Docs'],
    seed: 88,
    palette: 'citron',
    summary:
      'Das Fundament, auf dem meine Projekte stehen: Tokens, Komponenten und Regeln, die zwischen Figma und Code nicht auseinanderlaufen.',
    challenge:
      'Bei jedem neuen Projekt begann dieselbe Arbeit von vorn: Abstände, Farbrollen, Fokuszustände, Button-Varianten. Und nach zwei Monaten stimmten Design-Datei und Code nicht mehr überein.',
    approach:
      'Eine einzige Token-Quelle erzeugt CSS-Variablen und Figma-Styles. Komponenten sind nach Zuständen dokumentiert, nicht nach Aussehen: Was passiert bei Fehler, Ladevorgang, leerem Zustand, zu langem Text.',
    outcome:
      'Neue Projekte starten mit einem tragfähigen Fundament statt mit einem leeren Blatt. Themes wechseln über eine Variablenebene statt über Suchen und Ersetzen.',
    metrics: [
      { value: '120+', label: 'Design-Tokens' },
      { value: '2', label: 'Themes aus einer Quelle' },
      { value: '30+', label: 'dokumentierte Zustände' },
    ],
    stack: ['SCSS', 'CSS Custom Properties', 'Angular', 'Figma-Variablen'],
  },
  {
    slug: 'kinetic-lab',
    index: '05',
    title: 'Kinetic Lab',
    subtitle: 'Studien zu Motion und generativer Grafik',
    year: 'laufend',
    client: 'Eigene Forschung',
    role: 'Alles',
    tags: ['Canvas', 'Generative Art', 'Experiment'],
    seed: 105,
    palette: 'cobalt',
    summary:
      'Eine laufende Sammlung von Experimenten: Strömungsfelder, kinetische Typografie, Scroll-Choreografien. Der Ort, an dem Techniken entstehen, die später in Kundenprojekte wandern.',
    challenge:
      'Effekte, die auf einem MacBook toll aussehen, ruinieren auf einem drei Jahre alten Android das Scrollen. Und Bewegung, die niemand abschalten kann, ist ein Barriere-Problem.',
    approach:
      'Jedes Experiment hat ein Performance-Budget und respektiert reduzierte Bewegung. Partikelzahl skaliert mit der Viewport-Fläche, Animationen pausieren im Hintergrund, jede Komposition muss auch als stilles Einzelbild funktionieren.',
    outcome:
      'Der Hintergrund dieser Seite kommt von hier — ein Strömungsfeld, das auf den Cursor reagiert und bei „prefers-reduced-motion“ zu einem ruhigen Stillbild wird.',
    metrics: [
      { value: '60', label: 'fps als Budget' },
      { value: '0', label: 'externe Motion-Libs' },
      { value: '∞', label: 'Varianten pro Seed' },
    ],
    stack: ['Canvas 2D', 'requestAnimationFrame', 'IntersectionObserver'],
  },
];

export const navLinks = [
  { label: 'Arbeiten', fragment: 'arbeiten' },
  { label: 'Leistungen', fragment: 'leistungen' },
  { label: 'Studio', fragment: 'studio' },
  { label: 'Prozess', fragment: 'prozess' },
  { label: 'Kontakt', fragment: 'kontakt' },
] as const;

export function projectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function nextProject(slug: string): Project {
  const current = projects.findIndex((project) => project.slug === slug);
  return projects[(current + 1) % projects.length];
}
