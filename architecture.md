# RehabTrack India architecture

RehabTrack India is a Next.js application for quarterly rehabilitation program reporting. Member organizations enter program activity by facility and yard. TPW staff use a workspace to track submissions and review combined figures. This guide follows the implementation in the repository and gives you a reading order for learning the code.

## Application structure

```mermaid
flowchart LR
    Browser["Browser · React pages and forms"] --> Next["Next.js · pages and API routes"]
    Next --> Auth["Better Auth · session lookup"]
    Next --> Reporting["Reporting code · access, validation, queries"]
    Auth --> Pool["pg.Pool"]
    Reporting --> Pool
    Pool --> Neon["Neon PostgreSQL · auth tables, reporting tables, views"]
    Next --> Assets["public/ · styles, images and static PDFs"]
```

| Area | Start here | What to look for |
| --- | --- | --- |
| Public pages | [Root layout](app/layout.jsx), [home](app/page.jsx), [site group](app/(site)) | Next.js file-based routing, shared site shell, and assets served from `public/` |
| Workspace | [Dashboard route](app/(dashboard)/team-dashboard/[[...view]]/page.jsx), [workspace shell](app/(dashboard)/team-dashboard/workspace.jsx) | How the route selects a view and how client components get the workspace account |
| Quarterly intake | [Log data page](app/(dashboard)/log-data/page.jsx), [intake form](app/(dashboard)/log-data/intake.jsx) | Form steps, React state, previous-report prefill, and submission retries |
| HTTP layer | [Catch-all route](app/api/[...path]/route.js), [reporting handler](lib/server/api.js) | How requests reach the reporting code and how it returns errors |
| Persistence | [Database pool](lib/server/db.js), [relational migration](db/migrations/002_relational_reporting.sql) | Connection reuse, transaction boundaries, constraints, triggers, and read views |

Parenthesized folders are Next.js route groups. For example, `app/(dashboard)/log-data/page.jsx` maps to `/log-data/`. The optional catch-all route `[[...view]]` serves both the dashboard landing page and known subviews like `/team-dashboard/programs/`. Interactive components marked `'use client'` handle events and state in the browser. Route handlers use the Node.js runtime for database access. The project uses JavaScript and JSX.

## Follow a quarterly submission through the code

1. **Start at the form.** In [intake.jsx](app/(dashboard)/log-data/intake.jsx), follow `IntakeForm` and `submit()`. The form tracks a reporting period, selected facilities and yards, and the programs that ran there. To prefill from history it requests `GET /api/dashboard/?org=…`. At submission it builds an `{ id, submission }` payload. The document includes `reportingPeriod`, `prisons` (the facility list), and `programs`. Each program has aggregate participant counts, site details, and facility/yard assignments.
2. **Follow the request into Next.js.** The form POSTs to `/api/submissions/`. The [catch-all route](app/api/[...path]/route.js) adapts the Web `Request` and its body stream to the interface expected by `handleApi`, then returns a Web `Response`. The [handler](lib/server/api.js) checks the pilot flag, resolves reporting access, validates the submission ID and document, and checks organization ownership.
3. **Read the validation rules.** [validation.js](lib/server/validation.js) checks the quarter and year, numeric ranges, dates, and that program assignments refer to selected facility/yard pairs. It recomputes totals on the server from the program data. For example, delivered participant hours are the sum of `courseHours × participantsCompleted` for each program.
4. **Trace the transaction.** For an authenticated submission, the handler locks the organization's row before checking for an existing report in that quarter. The lock serializes concurrent attempts for the same organization. An identical retry with the same ID returns the original receipt. A conflicting submission for that quarter returns HTTP 409. The browser saves the attempt in local storage before sending it so a retry after an uncertain response can reuse the same payload and ID.
5. **Find the database trigger.** The handler inserts into `submissions`. SQL in the [relational migration](db/migrations/002_relational_reporting.sql) stores the original JSON document and normalizes its reporting data as part of the same transaction. A database failure rolls back the write, including its normalized rows.

The reporting API is gated by `DEMO_MODE=true` for synthetic data. When Better Auth is unconfigured, the reporting handler takes a separate demo branch that supports upserts by submission ID. For the signed-in judge demo accounts, authorization still follows the session-backed path.

## Model the data before reading the queries

| Concept | Tables and views | Why it exists |
| --- | --- | --- |
| Current organization and program identities | `organizations`, `facilities`, `yards`, `programs`, `program_locations` | Keep stable identities and the latest reported program configuration |
| Historical reports | `submissions`, `submission_facilities`, `submission_yards`, `submission_programs` | Preserve each report's period and labels as submitted |
| Metrics and location links | `program_metric_groups`, `submission_program_locations` | Store counts and hours at their reporting scope and link them to the relevant yards |
| Read compatibility | `submission_read_models`, `submission_requires_location_ui` | Rebuild the browser's document shape and identify reports the current interface cannot represent |

The key SQL relationship is **many locations to one shared metric group**. A program with 20 participants across three yards can produce three location links and one metric group containing 20. If you join the group to its three locations and then sum the participant column, you get an inflated 60. Aggregate metric groups before joining locations, as the `submission_report_totals` view does.

The schema also supports location-specific metric groups. The current form collects site details but the compatibility write path normalizes the program-level figures into one shared group. The shared-only API paths check `submission_requires_location_ui` before returning or overwriting data they cannot represent. Read the [database notes](db/README.md) for the relationship constraints and the handling of older reports.

## Follow dashboard reads and exports

| Request | Code to read | Result |
| --- | --- | --- |
| `GET /api/pilot-account/` | [Account route](app/api/pilot-account/route.js), [workspace shell](app/(dashboard)/team-dashboard/workspace.jsx) | The browser learns the active organization and account permissions |
| `GET /api/dashboard/` | [Reporting handler](lib/server/api.js), [dashboard data helpers](lib/reporting/dashboard-data.js) | Organization profile and submission documents reconstructed from the relational read view |
| `GET /api/programs/`, `/api/submissions/`, `/api/organizations/`, `/api/submission-tracking/` | [registers.js](lib/server/registers.js) | Register, detail, and tracking responses, with filtering and pagination where applicable |
| `GET /api/overview/` | [overview.js](lib/server/overview.js), [overview component](app/(dashboard)/team-dashboard/overview.jsx) | Staff totals and trend points calculated from the latest reported state of each program |
| `GET /api/annual-report/` | [Annual report route](app/api/annual-report/route.js), [PDF builder](lib/server/annual-report.js) | Live PDF generated for a reporting year and the caller's allowed organization scope |

For the overview, follow `loadTpwOverview()` from the SQL aggregation to the JavaScript `Map` keyed by organization and program. Its trend points group records by the quarter of the UTC submission timestamp and carry forward the latest program state. For reporting-period queries such as the annual PDF, follow the stored reporting year and quarter. The declared reporting period and the date a report was filed can differ.

For browser-generated CSV, start with [exports.js](lib/reporting/exports.js) and its caller in [controls.jsx](app/(dashboard)/team-dashboard/controls.jsx). The checked-in PDFs under [public/report](public/report) are static files. Their source data and historical Python generation scripts live in [lib/report-generation](lib/report-generation/README.md).

## Follow a permission check

[auth.js](lib/server/auth.js) configures Better Auth with a PostgreSQL-backed session and email/password sign-in. [reporting-access.js](lib/server/reporting-access.js) reads the session from request headers. It checks `tpw_staff` for staff access, then uses `reporting_auth_organizations` to map Better Auth membership to a reporting organization. An organization admin or owner can submit reports and manage members. Other members can submit when granted `can_submit_reports`. The server uses the access result to scope requests, even when the browser includes its own organization ID.

To see how these records are created, read the [staff organization route](app/api/staff-organizations/route.js), [invitations route](app/api/pilot-invitations/route.js), and [auth SQL migrations](db/auth). The dashboard also uses permissions to decide which controls to render.

## Run and verify

Use the Node.js version range in [package.json](package.json). From the repository root, run `npm ci`, configure `.env.local` using [.env.example](.env.example), and start with `npm run dev`. For a fresh synthetic Neon branch, the setup order is `npm run db:migrate` followed by `npm run db:auth-setup`. Migration uses the direct connection in `DATABASE_URL_UNPOOLED`. The runtime uses `DATABASE_URL` through a process-level `pg.Pool`. See [db/README.md](db/README.md) for bootstrap details.

| Command | What it checks |
| --- | --- |
| `npm run test:neon` | Node unit tests for submission validation |
| `npm run test:browser` | Playwright workspace smoke test against a running app, with mocked reporting requests |
| `npm run db:migrate -- --dry-run` | Pending SQL migrations and relational checks on the configured database, followed by rollback |
| `npm run build` | Production compilation and Next.js route build |

The [Dockerfile](Dockerfile) builds the Next.js production app and starts it on port 3000. The [deployment runbook](AWS-DEPLOYMENT.md) describes GitHub Actions publishing the image to ECR and Terraform provisioning CloudFront, an Application Load Balancer, and EC2. The dedicated [health route](app/api/health/route.js) checks that the application responds without a database query.

## Code-reading exercises

1. Pick a single program with two yards and follow its data from the form's `program.sites` array to the submitted `assignments`, the SQL location links, and the reconstructed read model. Sketch the resulting rows.
2. Draw what happens if the browser sends the same submission twice or two tabs send different IDs for the same organization and quarter. Find the lock, the equality check, and each response in `handleApi`.
3. Trace an organization member's request for `/api/submissions/` from the workspace to the session and membership lookup, then find where the server sets the organization scope before querying.
