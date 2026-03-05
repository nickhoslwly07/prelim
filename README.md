# LAB – CarParts Control

This is an Angular application for managing **car parts**, **orders**, and **order history**.  
It was generated using [Angular CLI](https://github.com/angular/angular-cli) version **21.1.3**.

---

## Requirements

- **Node.js** (v18 or newer)
- **npm** (comes with Node.js)
- **Angular CLI** (global)

Install Angular CLI globally (once only):

```bash
npm install -g @angular/cli
```

> Tip: Sa terminal, siguraduhon nga naa ka sa folder nga `LAB` (`cd LAB`) before modagan ug commands.

---

## Install dependencies

From the project root (`LAB` folder), run:

```bash
npm install
```

This will download all packages needed by the Angular app.

---

## Development server (frontend)

To start the Angular development server, run:

```bash
ng serve
```

Then open your browser and go to `http://localhost:4200/`.  
The app will **auto‑reload** whenever you change any source file.

---

## Mock backend (JSON Server)

This project uses `db.json` as a simple fake REST API.

From the `LAB` folder, run:

```bash
npx json-server --watch db.json --port 3000
```

This will start a mock API at `http://localhost:3000/` with:

- `/users`
- `/products`
- `/orders`
- `/orderHistory`

Make sure **both** are running while you use the app:

1. `ng serve`  → Angular frontend (`http://localhost:4200/`)
2. `npx json-server --watch db.json --port 3000` → mock backend (`http://localhost:3000/`)

---

## Default login

Use this test account (from `db.json`) to sign in:

- **Username**: `nickho`
- **Password**: `nickho123`

Enter these credentials on the login page and click **“Sign in”**.

---

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

---

## Building

To build the project for production, run:

```bash
ng build
```

This compiles the project and stores the build artifacts in the `dist/` directory.  
By default, the production build is optimized for performance and speed.

---

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, run:

```bash
ng test
```

---

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an e2e framework by default; you can choose one that fits your needs.

---

## Useful links

- [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli)
