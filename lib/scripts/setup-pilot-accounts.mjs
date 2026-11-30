/**
 * Creates the 3 development picker accounts and links them to demo orgs.
 * Run: node --env-file-if-exists=.env.local lib/scripts/setup-pilot-accounts.mjs
 */
import { betterAuth } from 'better-auth';
import { organization } from 'better-auth/plugins';
import pg from 'pg';

const { DATABASE_URL_UNPOOLED: connectionString, BETTER_AUTH_SECRET: secret, BETTER_AUTH_URL: baseURL, AUTH_PILOT_PASSWORD: password } = process.env;
if (!connectionString || !secret || !baseURL || !password) {
  throw new Error('Missing env vars: DATABASE_URL_UNPOOLED, BETTER_AUTH_SECRET, BETTER_AUTH_URL, AUTH_PILOT_PASSWORD');
}

const pool = new pg.Pool({ connectionString, connectionTimeoutMillis: 10000 });
const auth = betterAuth({
  database: pool,
  secret,
  baseURL,
  emailAndPassword: { enabled: true, autoSignIn: false },
  plugins: [organization({ allowUserToCreateOrganization: false })],
});

async function ensureUser(email, name) {
  const { rows } = await pool.query(`SELECT id FROM "user" WHERE email = $1`, [email]);
  if (rows.length) { console.log(`  exists: ${email}`); return rows[0].id; }
  const result = await auth.api.signUpEmail({ body: { email, password, name } });
  console.log(`  created: ${email}`);
  return result.user.id;
}

async function ensureAuthOrg(reportingOrgId, orgName) {
  // Check if already linked
  const { rows: existing } = await pool.query(
    `SELECT auth_org_id FROM reporting_auth_organizations WHERE reporting_org_id = $1`,
    [reportingOrgId]
  );
  if (existing.length) return existing[0].auth_org_id;

  // Create a Better Auth organization
  const slug = reportingOrgId + '-auth';
  const { rows: existingOrg } = await pool.query(`SELECT id FROM organization WHERE slug = $1`, [slug]);
  let authOrgId;
  if (existingOrg.length) {
    authOrgId = existingOrg[0].id;
  } else {
    const { rows } = await pool.query(
      `INSERT INTO organization(id, name, slug, "createdAt") VALUES(gen_random_uuid(), $1, $2, now()) RETURNING id`,
      [orgName, slug]
    );
    authOrgId = rows[0].id;
  }
  await pool.query(
    `INSERT INTO reporting_auth_organizations(reporting_org_id, auth_org_id) VALUES($1, $2) ON CONFLICT DO NOTHING`,
    [reportingOrgId, authOrgId]
  );
  console.log(`  linked reporting org ${reportingOrgId} -> auth org ${authOrgId}`);
  return authOrgId;
}

async function ensureMember(userId, authOrgId, role, canSubmit) {
  const { rows } = await pool.query(
    `SELECT id FROM member WHERE "userId" = $1 AND "organizationId" = $2`,
    [userId, authOrgId]
  );
  if (rows.length) return;
  await pool.query(
    `INSERT INTO member(id, "organizationId", "userId", role, can_submit_reports, "createdAt")
     VALUES(gen_random_uuid(), $1, $2, $3, $4, now())`,
    [authOrgId, userId, role, canSubmit]
  );
}

try {
  console.log('Setting up pilot accounts...\n');

  // Link Prayas to an auth org (used for admin + member accounts)
  const prayasAuthOrg = await ensureAuthOrg('org-prayas', 'Prayas (TISS)');

  // Create the 3 pilot users
  console.log('\nCreating users:');
  const adminId  = await ensureUser('auth-pilot@example.com',        'Demo Admin (Prayas)');
  const memberId = await ensureUser('auth-pilot-invite@example.com', 'Demo Member (Prayas)');
  const staffId  = await ensureUser('auth-pilot-staff@example.com',  'Demo Staff');

  // Wire admin and member to Prayas
  console.log('\nLinking memberships:');
  await ensureMember(adminId,  prayasAuthOrg, 'admin',  true);
  await ensureMember(memberId, prayasAuthOrg, 'member', false);
  console.log('  admin -> Prayas (TISS)');
  console.log('  member -> Prayas (TISS)');

  // Mark staff in tpw_staff table
  await pool.query(`INSERT INTO tpw_staff(user_id) VALUES($1) ON CONFLICT DO NOTHING`, [staffId]);
  console.log('  staff -> tpw_staff table');

  console.log('\nDone! Development picker accounts ready:');
  console.log('  Org 1 Admin  -> auth-pilot@example.com');
  console.log('  Org 1 Member -> auth-pilot-invite@example.com');
  console.log('  TPW Staff    -> auth-pilot-staff@example.com');
  console.log(`  Password for all: ${password}`);
} finally {
  await pool.end();
}
