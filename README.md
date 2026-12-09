# StudioGualtieri

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.33.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

# Instagram-Portfolio im Nails-Showcase

Das Showcase zeigt derzeit eine statische, gekennzeichnete Vorschau mit Beispielbildern und ruft die API nicht auf. Der folgende Zugang ist nur für eine spätere Live-Integration relevant.

Die vorbereitete API verwendet Instagram Login. Sie benötigt die Zustimmung der Kontoinhaberin, ein professionelles Instagram-Konto und ein für dieses Konto autorisiertes Token mit `instagram_business_basic`. Das Token ausschließlich serverseitig als `INSTAGRAM_ACCESS_TOKEN` in den Vercel-Umgebungsvariablen setzen, niemals im Repository oder im Angular-Bundle. Danach neu deployen. Ein ablaufendes Token muss rechtzeitig erneuert beziehungsweise der Zugang erneut autorisiert werden.

Die Vercel-Funktion `/api/instagram` liefert bis zu neun Einzelbilder und Video-Vorschaubilder; Karussells werden derzeit ausgelassen. Für eine Live-Integration müsste das Frontend wieder mit der Funktion verbunden werden und Fehler behandeln. `npm start` startet nur Angular und nicht die Vercel-Funktion; für einen vollständigen lokalen Test ist eine passende Vercel-Entwicklungsumgebung mit Token erforderlich. Vor Veröffentlichung Nutzungsrechte und Datenschutzhinweise für Instagram-Bilder prüfen.
