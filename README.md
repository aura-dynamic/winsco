# Winsco

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.0.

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

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Code formatting

This project uses [Prettier](https://prettier.io/) (locked in `package-lock.json` and configured in `.prettierrc` alongside `.editorconfig`) to keep TypeScript, Angular templates, SCSS, JSON, and Markdown formatting consistent. ESLint is not currently configured.

- **Check formatting**:
  ```bash
  npm run format:check
  ```
- **Format files**:
  ```bash
  npm run format
  ```
- **Recommended workflow**: Enable Prettier in VS Code using the workspace recommendations in `.vscode/extensions.json` (`angular.ng-template` and `esbenp.prettier-vscode`); `.vscode/settings.json` formats modified files on save. Format only the files you actively edit unless intentionally preparing a dedicated formatting-only commit (untouched legacy/migrated files are left unformatted outside active cleanup).
- **Excluded files**: `.prettierignore` excludes `dist/`, `.angular/`, `coverage/`, `out-tsc/`, `node_modules/`, `package-lock.json`, and `public/assets/`. Static deployment files without a Prettier parser (`public/.htaccess`, `public/robots.txt`, `public/sitemap.xml`, `public/favicon.ico`) are also left untouched.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
