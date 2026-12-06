# RehabTrack India

The personal project is live on [Vercel](https://rehabtrack-india.vercel.app/). The reporting workspace requires an account.

Member organizations use this app to report quarterly program activity by facility and yard. Staff can review submissions and see collective totals.

## Run locally

Install dependencies with `npm ci`, configure the environment variables documented in [.env.example](.env.example), and run `npm run dev`. Open [Sign in](http://localhost:3000/sign-in/) to get started.

## Application

- `lib/` contains shared reporting logic, number animations, backend code, and scripts.
- `lib/report-generation/` holds source datasets and manual generators for static reports and CSV files.
- `app/` contains the Next.js workspace and API routes.
- `lib/server/` contains reporting access, validation, and database queries.
- `public/` holds the directly served stylesheets, fonts, images, and report PDFs. Edit these files directly.
- The hosted app uses Vercel for Next.js, Neon PostgreSQL for reporting data, and Better Auth for sign-in.

Run `npm run build` to check the production build and `npm run test:neon` to check submission validation. The browser smoke test runs with `npm run test:browser` against a running app and uses mocked reporting requests.

See the [architecture guide](architecture.md) for a walkthrough of the code and database. The [AWS deployment runbook](AWS-DEPLOYMENT.md) documents the original hackathon setup.
