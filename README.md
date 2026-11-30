# RehabTrack data collection tool

Member organizations use this app to report quarterly program activity by facility and yard. TPW staff can review submissions and see collective totals.

## Run locally

Install dependencies with `npm ci`, configure the environment variables documented in [.env.example](.env.example), and run `npm run dev`. Open [Sign in](http://localhost:3000/sign-in/) to get started.

## Application

- `lib/` contains shared reporting logic, number animations, backend code, and scripts.
- `lib/report-generation/` holds source datasets and manual generators for static reports and CSV files.
- `app/` contains the Next.js workspace and API routes.
- `lib/server/` contains reporting access, validation, and database queries.
- `public/` holds the directly served stylesheets, fonts, images, and report PDFs. Edit these files directly.
- The hackathon prototype runs on AWS and uses Neon PostgreSQL for reporting data and Better Auth for sign-in. [Open the live judge demo](https://d2c2knbm2c7ny.cloudfront.net/sign-in/).

Run `npm run build` to check the production build and `npm run test:neon` to check submission validation. The browser smoke test runs with `npm run test:browser` against a running app and uses mocked reporting requests.

See the [AWS deployment runbook](AWS-DEPLOYMENT.md) to publish a synthetic-data demo.
