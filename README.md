# Julen Zulaika — Personal Website

Portfolio website of Julen Zulaika, full-stack developer based in Kraków.

**Live:** [www.jzulaika.com](https://www.jzulaika.com)

Built with Angular 20 (standalone components), prerendered to static HTML and
deployed on Vercel. The only server code is the contact form function.

## Features

- **Three languages:** Polish (default), English and Spanish, with localized URLs
- **Static prerendering (SSG)** with client hydration
- **SEO:** per-page title, description, canonical, Open Graph, `hreflang` and
  JSON-LD, plus a generated sitemap
- **Light and dark themes:** follows the system preference and remembers the choice
- **Accessibility:** skip link, keyboard-friendly mobile menu, reduced-motion
  support
- **Performance:** self-hosted variable fonts, lazy-loaded routes and images, and
  scroll animations that never hide content already on screen

## Tech stack

| Area     | Tools                                           |
| -------- | ----------------------------------------------- |
| App      | Angular 20, TypeScript, SCSS                    |
| i18n     | ngx-translate with bundled JSON dictionaries    |
| Quality  | Karma + Jasmine, angular-eslint, GitHub Actions |
| Hosting  | Vercel (static files)                           |

## Getting started

You need Node.js `^20.19.0`, `^22.12.0` or `>=24.0.0` (CI uses Node 24). Running
the tests also requires Chrome.

```bash
npm ci
npm start
```

The dev server runs at <http://localhost:4200>.

## Scripts

| Command                 | Description                                                      |
| ----------------------- | ---------------------------------------------------------------- |
| `npm start`             | Start the dev server                                             |
| `npm run build`         | Production build and prerender, output in `dist/julen-website/browser` |
| `npm run watch`         | Development build in watch mode                                  |
| `npm test`              | Run the unit tests in watch mode                                 |
| `npm run lint`          | Run ESLint                                                       |
| `npm run test:api`      | Test the contact function (no email is sent)                     |
| `npm run export-routes` | Regenerate `prerender-routes.txt` and `public/sitemap.xml`       |
| `npm run verify:seo`    | Check the SEO tags of every prerendered page (build first)       |

To run the tests once, as CI does:

```bash
npm test -- --watch=false --browsers=ChromeHeadlessNoSandbox
```

`verify:seo` fails if a page is missing its title, meta description, canonical
URL, Open Graph title or image, or `hreflang` links, if `<html lang>` or the
canonical URL does not match the page path, or if a home, about or project page
has no JSON-LD.

## Project structure

```text
src/
  app/
    core/       Language, SEO, scroll and theme services, language route guard
    features/   Pages: home, about, portfolio, project, contact, not-found
    shared/     Reusable UI: header, footer, menus, cards, reveal directive…
    data/       Content: profile, projects, skills, navigation, contact
    models/     Provider-agnostic TypeScript interfaces
    services/   PortfolioService → DataProvider → StaticDataProvider
    i18n/       UI strings (pl/en/es.json), localized routes, translation loader
  styles/       Design tokens, base styles and fonts, utility classes
  testing/      Shared test providers
api/            Vercel Function for the contact form
scripts/        Route/sitemap generator and SEO check
tests/api/      Tests for the function
public/         Static assets: fonts, images, sitemap, robots.txt
```

## Content and translations

| Text                                        | Where it lives                       |
| ------------------------------------------- | ------------------------------------ |
| Interface strings (buttons, headings, copy) | `src/app/i18n/{pl,en,es}.json`       |
| Projects, profile, navigation, contact      | `src/app/data/`                      |
| SEO titles and descriptions                 | Each page in `src/app/features/`     |

Localized content uses `{ pl, en, es }` objects, so TypeScript reports a missing
language. A test checks that the three JSON dictionaries have the same keys.

Components read content only through `PortfolioService`, which depends on the
`DataProvider` interface. To move to an API later, implement that interface and
provide it for the `DATA_PROVIDER` token.

### URLs

| Page      | Polish           | English                    | Spanish          |
| --------- | ---------------- | -------------------------- | ---------------- |
| Home      | `/pl`            | `/en`                      | `/es`            |
| About     | `/pl/o-mnie`     | `/en/about`                | `/es/sobre-mi`   |
| Portfolio | `/pl/portfolio`  | `/en/portfolio`            | `/es/portfolio`  |
| Project   | `/pl/portfolio/:slug` | `/en/portfolio/:slug` | `/es/portfolio/:slug` |
| Contact   | `/pl/kontakt`    | `/en/contact`              | `/es/contacto`   |

### Adding a project

1. Add it to `src/app/data/projects.en.ts`. This file holds the text for **all
   three languages**; `projects.pl.ts` and `projects.es.ts` copy from it. The
   array order is the order shown on the site.
2. Put local images in `public/projects/`. Give each gallery image its `width`
   and `height` so the frame matches it (otherwise it is cropped to 16:10). Use
   a smaller file for the card `thumbnail`.
3. Fill `features` and `engineering` with facts about the project. Set
   `links.live` for the "Visit website" button and `links.code` for public
   repositories. Set `featured` to list it
   on the home page (the tests expect exactly three featured projects).
4. Update the tests that list the projects, their order and their links.
5. Run `npm run export-routes` and **commit** `prerender-routes.txt` and
   `public/sitemap.xml`. Vercel only runs `npm run build`, so a route missing
   from the committed file is not prerendered.

## Contact form

The form on the contact page posts to [`api/contact.ts`](api/contact.ts), which
validates the data on the server and emails it through
[Resend](https://resend.com). Nothing is stored.

Set these variables in Vercel (Project Settings, Environment Variables) and
redeploy. Never commit them or put them in Angular code.

| Variable             | Required | Description                                      |
| -------------------- | -------- | ------------------------------------------------ |
| `RESEND_API_KEY`     | Yes      | API key from Resend                              |
| `CONTACT_TO_EMAIL`   | Yes      | Inbox that receives the messages                 |
| `CONTACT_FROM_EMAIL` | No       | Sender on a domain verified in Resend            |

Without a verified domain, the default sender `onboarding@resend.dev` only
delivers to the email address of your Resend account.

Spam protection is a hidden honeypot field plus a limit of five messages per
client every ten minutes. The limit lives in memory, so it is best effort; add a
Vercel Firewall rate-limit rule if abuse appears.

`npm start` does not run functions: locally the form shows its error state with
the email fallback.

## Testing

Tests use the real translation dictionaries through
`provideTestTranslations()` (`src/testing/translations.ts`).

Tests for features that are not implemented yet (profile photo, extra gallery
images and others) are commented out. Search for `TODO(` to find them and the
instructions for enabling each one.

## CI and deployment

On every push and pull request to `main`, GitHub Actions
([`ci.yml`](.github/workflows/ci.yml)) runs:

1. Route and sitemap generation
2. Type check (app, tests and function)
3. Lint
4. Contact function tests
5. Unit tests
6. Production build
7. SEO check

Vercel deploys the static output. It runs independently from CI, so a failing
check does not by itself block a deployment.

[`vercel.json`](vercel.json) defines the cache and security headers and redirects
`/` to a language: first the saved choice (`jz-lang` cookie), then a Spanish or
English browser preference, and Polish otherwise.
