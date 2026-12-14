# Salesforce

A headless storefront on **Salesforce Commerce Cloud**, built with Salesforce's PWA Kit and its Retail React App, restyled in TheBensage's brand and self-hosted as a Docker container.

Products, prices, stock, search, baskets and orders come from Salesforce's public demo instance through the Shopper APIs. This repo owns what the shopper sees and the server that renders it. Nothing is charged or shipped: check out with the test card `4111 1111 1111 1111`.

## Features

| Route                             | Description                                                       |
| --------------------------------- | ----------------------------------------------------------------- |
| `/`                               | Homepage: departments, new arrivals and electronics               |
| `/category/<id>`, `/search?q=`    | Listings with filters, sort and paging                            |
| `/product/<id>`                   | Product details: colours, sizes, stock                            |
| `/cart`                           | Basket: quantities, promotions, bonus products                    |
| `/checkout`                       | Guest checkout: contact, shipping, payment                        |
| `/checkout/confirmation/<number>` | Order summary                                                     |
| `/health`, `/health/live`         | Health checks: with the Commerce API (503 when down), and without |

The store is **guest-only**: no sign-in, accounts, wishlist, store locator or order lookup.

## How it is built

PWA Kit's extensibility model: `@salesforce/retail-react-app` is a dependency, and `overrides/app/` holds only the files that differ. A file there replaces Salesforce's file at the same path; inside `overrides/`, importing Salesforce's path still gets the original, so an override can wrap it rather than copy it.

```
overrides/app/
  ssr.js        server entry (PWA Kit requires the name); exports server/app.ts
  main.ts       browser entry
  routes.tsx    Salesforce's routes without the account pages
  server/       the Express app, the self-hosted runtime, security headers, health checks
  theme/        the Chakra theme from SharedUI's palette, light/dark mode
  components/   page shell, providers, header, footer, theme picker, banner, cookie notice
  pages/        home, order confirmation, empty basket, guest-only checkout
config/         PWA Kit settings (the Commerce Cloud instance)
server.mts      production entry: runs the build under plain Node
```

PWA Kit is built for Salesforce's Managed Runtime (Lambda behind a CDN). `server/self-hosted.ts` swaps in a runtime that does the CDN's jobs in Express, so the same build runs as an ordinary Node server.

Stack: PWA Kit 3.22, Retail React App 11 (React 18, Chakra UI 2, React Query), Node 24 (the newest PWA Kit supports), TypeScript 4.9.

## Development

Needs Node 24 (`.nvmrc`).

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

The site runs at http://localhost:3005.

| Command                | What it does                                        |
| ---------------------- | --------------------------------------------------- |
| `npm run dev`          | Development server with rebuilds on save            |
| `npm run build`        | Production build into `build/`                      |
| `npm start`            | Runs the production build as the container does     |
| `npm run check`        | Formatting, lint, type check and tests (CI runs it) |
| `npm run docker:build` | Builds the production image                         |

## Configuration

Settings are read when the server starts, never at build time, so one image works on any domain.

| Variable        | Purpose                                                                                                             |
| --------------- | ------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL`      | The public address: absolute links, the guest-login callback, HSTS when `https`. Default `http://localhost:<PORT>`. |
| `MAIN_SITE_URL` | The main site, for the footer links and the shared theme cookie. Unset hides those links.                           |
| `PORT`          | Listening port. Default 3005; the Docker image sets 3000.                                                           |

None of them is secret, and the site needs no secrets. `config/default.js` points at Salesforce's public demo instance with the values Salesforce's own demo preset uses: an API short code, organisation and site IDs, and a **public** SLAS client ID. Public clients have no secret and can only start guest sessions. To use your own instance, replace them; a private SLAS client's secret belongs in the environment as `PWA_KIT_SLAS_CLIENT_SECRET`, never in the code.

## Security

- A Content Security Policy built per request: everything `'self'` except Salesforce's image CDN. HSTS when the site is `https`, plus Helmet's headers.
- Salesforce's demo client accepts only a `localhost` login callback, so the API proxy rewrites that redirect to `<SITE_URL>/callback` (and only that redirect).
- The server build's files are never served over HTTP.
- Cookies: the guest session and basket, and a `theme` cookie once a visitor picks light or dark, shared across the main domain. No analytics or tracking. PWA Kit strips cookies before rendering, so the server passes only the theme choice through (with `Vary: Cookie`).

## Deployment

The Dockerfile builds a small Node 24 image that listens on port 3000, writes nothing to disk, and reports health at `/health/live`. CI (`.github/workflows/ci.yml`) runs `npm run check` and the build on every push; on `main` it publishes the image to GitHub's container registry and, after approval, deploys it to Coolify with Infrastructure's shared action.

## Limitations

- The demo instance is shared, so stock and promotions can change, and it sends no emails.
- Page Designer content isn't available on it (403 in the server log, harmless), so the homepage is this repo's own.
- One site and locale: `RefArch`, `en-US`, USD.

## Licence

This repo's code is MIT ([LICENSE](LICENSE)). The Retail React App and the files adapted from it are © Salesforce, Inc., BSD 3-Clause ([LICENSE-SALESFORCE](LICENSE-SALESFORCE)); each adapted file says so in its header. The fonts are under the SIL Open Font License (`overrides/app/static/fonts/OFL.txt`).

Salesforce and Commerce Cloud are trademarks of Salesforce, Inc. This is an independent demo using Salesforce's public demo instance.
