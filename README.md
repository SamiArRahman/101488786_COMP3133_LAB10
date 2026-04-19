# Angular Multi-Environment Demo

This Angular 21 demo shows how to configure one application for three environments:

- `TEST`
- `UAT`
- `PROD`

The setup follows Angular's environment configuration guide:

- Angular CLI environments: https://angular.dev/tools/cli/environments

## How this project is configured

Angular replaces `src/environments/environment.ts` during build time based on the selected
configuration in `angular.json`.

- `environment.ts` is the default `PROD` configuration
- `environment.testing.ts` is used for the `test` build configuration
- `environment.uat.ts` is used for the `uat` build configuration

The reusable values live in `src/environments/environment.catalog.ts`, while the active
environment is imported in `src/app/app.ts`.

## Run the demo

Install dependencies if needed:

```bash
npm install
```

Start each environment:

```bash
npm start
npm run start:uat
npm run start:prod
```

Build each environment:

```bash
npm run build:test
npm run build:uat
npm run build:prod
```

Run unit tests:

```bash
npm test
```

## What to observe in the app

When you switch configurations, the dashboard updates the following values:

- active environment name
- API URL
- support email
- approval flow
- analytics flag
- mock payment flag

This proves the Angular CLI file replacement is working correctly.

## State management learning note

The interactive checklist in the demo uses an Angular `signal` for small, local UI state.
That fits this assignment well because the state is only needed inside one component.

Based on the state management article below, a practical rule of thumb is:

- use component state or signals for small local interactions
- use a shared service with RxJS for cross-component data sharing
- use a store library such as NgRx when the app becomes large, event-heavy, or needs
  strict predictability

Reference:

- https://dev.to/chintanonweb/angular-state-management-a-comparison-of-the-different-options-available-100e

## Submission reminder

- Take screenshots of the running app for `TEST`, `UAT`, and `PROD`
- Take screenshots of the key source files such as `angular.json` and `src/environments/*`
- Remove `node_modules` before creating the zip file
- Upload screenshots separately, not inside the project zip
- Push the project to GitHub and include your repository link in the submission
