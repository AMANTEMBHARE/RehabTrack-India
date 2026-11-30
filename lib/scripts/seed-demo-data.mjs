/**
 * Seeds realistic RehabTrack India demo data directly into the database.
 * Run: node --env-file-if-exists=.env.local lib/scripts/seed-demo-data.mjs
 */
import pg from 'pg';
import { randomUUID } from 'node:crypto';

const client = new pg.Client({ connectionString: process.env.DATABASE_URL_UNPOOLED, connectionTimeoutMillis: 15000 });

const orgs = [
  { id: 'org-prayas',   name: 'Prayas (TISS)' },
  { id: 'org-hrln',     name: 'Human Rights Law Network (HRLN)' },
  { id: 'org-spym',     name: 'Society for the Promotion of Youth and Masses (SPYM)' },
  { id: 'org-aarambh',  name: 'Khoj (Aarambh)' },
  { id: 'org-vidhi',    name: 'Vidhi Centre for Legal Policy' },
];

const allFacilities = [
  { code: 'MH-YCP', name: 'Yerwada Central Prison, Pune (MH-YCP)', yards: ['Ward A', 'Ward B', 'Ward C', 'Women Ward'] },
  { code: 'MH-ACP', name: 'Arthur Road Central Prison, Mumbai (MH-ACP)', yards: ['Ward 1', 'Ward 2', 'Ward 3'] },
  { code: 'MH-NCP', name: 'Nagpur Central Prison (MH-NCP)', yards: ['Ward A', 'Ward B', 'Open Ward'] },
  { code: 'MH-THP', name: 'Thane Central Prison (MH-THP)', yards: ['Ward 1', 'Ward 2'] },
  { code: 'MH-BCP', name: 'Byculla District Prison, Mumbai (MH-BCP)', yards: ['Women Ward', 'Youth Ward'] },
  { code: 'MH-NDP', name: 'Nashik Road Central Prison (MH-NDP)', yards: ['Ward A', 'Ward B'] },
];

const orgPrograms = {
  'org-prayas':  ['Legal Aid and Rights Awareness', 'Life Skills and Emotional Wellbeing', 'Children of Prisoners Support', 'Post-Release Reintegration Planning'],
  'org-hrln':    ['Undertrial Rights Workshop', 'Free Legal Representation Program', 'Bail Access Outreach'],
  'org-spym':    ['De-addiction and Substance Abuse Recovery', 'Mental Health Counselling Program', 'Vocational Skills Training'],
  'org-aarambh': ['Youth Education Program', 'Juvenile Justice Awareness', 'Life Skills for Young Offenders'],
  'org-vidhi':   ['Prison Policy Research and Advocacy', 'Staff Sensitisation Workshop', 'Prisoner Feedback and Documentation'],
};

const orgFacilities = {
  'org-prayas':  ['MH-YCP', 'MH-BCP', 'MH-THP', 'MH-NCP'],
  'org-hrln':    ['MH-YCP', 'MH-ACP', 'MH-NDP'],
  'org-spym':    ['MH-THP', 'MH-ACP', 'MH-NCP'],
  'org-aarambh': ['MH-BCP', 'MH-YCP'],
  'org-vidhi':   ['MH-YCP', 'MH-NCP', 'MH-NDP'],
};

const quarters = [
  { quarter: 1, year: 2024, submittedAt: '2024-04-10T09:30:00Z' },
  { quarter: 2, year: 2024, submittedAt: '2024-07-12T10:15:00Z' },
  { quarter: 3, year: 2024, submittedAt: '2024-10-08T11:00:00Z' },
  { quarter: 4, year: 2024, submittedAt: '2025-01-14T09:45:00Z' },
  { quarter: 1, year: 2025, submittedAt: '2025-04-11T10:30:00Z' },
  { quarter: 2, year: 2025, submittedAt: '2025-07-09T09:00:00Z' },
  { quarter: 3, year: 2025, submittedAt: '2025-10-13T10:45:00Z' },
  { quarter: 4, year: 2025, submittedAt: '2026-01-10T11:15:00Z' },
  { quarter: 1, year: 2026, submittedAt: '2026-04-08T09:30:00Z' },
  { quarter: 2, year: 2026, submittedAt: '2026-07-11T10:00:00Z' },
  { quarter: 3, year: 2026, submittedAt: '2026-10-14T09:15:00Z' },
];

const startQuarter = { 'org-prayas': 0, 'org-hrln': 0, 'org-spym': 2, 'org-aarambh': 4, 'org-vidhi': 6 };

function seededRandom(seed) {
  let s = seed;
  return () => { s = (s * 1664525 + 1013904223) & 0xffffffff; return (s >>> 0) / 0xffffffff; };
}

function makeDocument(org, quarter, year, submittedAt, qi) {
  const rng = seededRandom((org.id.length * 7 + quarter * 13 + year * 3 + qi * 17) * 1000003);
  const trend = 1 + qi * 0.04;
  const facilCodes = orgFacilities[org.id];
  const programNames = orgPrograms[org.id];

  const prisons = facilCodes.map(code => {
    const f = allFacilities.find(x => x.code === code);
    const numYards = rng() > 0.5 ? 2 : 1;
    return { code: f.code, name: f.name, yards: f.yards.slice(0, numYards) };
  });

  const programs = programNames.map((name, pi) => {
    const base = Math.round((18 + rng() * 32) * trend);
    const compRate = 0.55 + rng() * 0.35;
    const participantsCompleted = Math.round(base * compRate);
    const courseHours = Math.round((24 + rng() * 72) * 2) / 2;
    const numFacils = Math.min(facilCodes.length, rng() > 0.4 ? 2 : 1);
    const assignedCodes = facilCodes.slice(0, numFacils);
    const assignments = assignedCodes.map(code => {
      const p = prisons.find(pr => pr.code === code);
      return { code, yards: p.yards.slice(0, 1) };
    });
    return {
      id: `prog-${org.id}-${pi}`,
      name,
      status: rng() > 0.1 ? 'Completed' : 'In Progress',
      startDate: `${year}-${String(quarter * 3 - 2).padStart(2, '0')}-01`,
      endDate: rng() > 0.1 ? `${year}-${String(quarter * 3).padStart(2, '0')}-28` : '',
      courseHours,
      participants: base,
      participantsCompleted,
      assignments,
    };
  });

  return {
    organization: org.name,
    orgId: org.id,
    source: 'team-form',
    schemaVersion: 1,
    reportingPeriod: { quarter, year },
    submittedAt,
    prisons,
    programs,
    synthetic: true,
  };
}

await client.connect();
let inserted = 0, skipped = 0;

try {
  // 1. Upsert organisations
  for (const org of orgs) {
    await client.query(
      `INSERT INTO organizations(id, name, profile) VALUES($1,$2,$3) ON CONFLICT(id) DO UPDATE SET name=EXCLUDED.name`,
      [org.id, org.name, { synthetic: true }]
    );
  }
  console.log(`Orgs upserted: ${orgs.length}`);

  // 2. Insert submissions one at a time (trigger runs per row)
  for (const org of orgs) {
    for (let qi = 0; qi < quarters.length; qi++) {
      if (qi < startQuarter[org.id]) continue;
      const { quarter, year, submittedAt } = quarters[qi];
      const id = `sub-${org.id}-${year}-q${quarter}`;

      const existing = await client.query('SELECT id FROM submissions WHERE id=$1', [id]);
      if (existing.rowCount) { skipped++; continue; }

      const document = makeDocument(org, quarter, year, submittedAt, qi);
      await client.query(
        `INSERT INTO submissions(id, org_id, document, received_at)
         VALUES($1,$2,$3,$4)`,
        [id, org.id, document, submittedAt]
      );
      console.log(`  + ${org.name} Q${quarter} ${year}`);
      inserted++;
    }
  }

  console.log(`\nDone. Inserted: ${inserted}, Skipped: ${skipped}`);
} catch (err) {
  console.error('Error:', err.message);
} finally {
  await client.end();
}
