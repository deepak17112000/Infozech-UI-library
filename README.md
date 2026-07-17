# Infozech Design System — `@deepak17112000/ui`

Angular 19 standalone component library (87 components + design tokens, light/dark).
This repo is the **library workspace**; the publishable package lives in
[`projects/infozech/ui`](projects/infozech/ui).

- 📦 **Consumer guide (install / usage / upgrade):** [`projects/infozech/ui/README.md`](projects/infozech/ui/README.md)
- 📝 **Changelog & semver policy:** [`CHANGELOG.md`](CHANGELOG.md)
- ⬆️ **Migration / `ng update` guide:** [`MIGRATION.md`](MIGRATION.md)
- 🎨 **Figma source of truth:** [Infozech Design System](https://www.figma.com/design/4Fh4reuBwTB73eoF9p5ZOP/Infozech-Design-System--Copy-)

### Quick start (maintainers)

```bash
npm install
npm run build:lib     # ng build @infozech/ui  → dist/infozech/ui
npm run test:lib      # headless unit tests
```

Release: `npm run release:patch | release:minor | release:major` (see CHANGELOG for the
rules on which to use). Consumers can detect new versions with
[`scripts/check-updates.sh`](scripts/check-updates.sh).

---

## Angular CLI reference

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.27.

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
