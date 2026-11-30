import pg from 'pg';
const client = new pg.Client({ connectionString: process.env.DATABASE_URL_UNPOOLED });
await client.connect();
await client.query("DELETE FROM submissions WHERE id LIKE 'sub-%'");
await client.query("DELETE FROM programs WHERE org_id LIKE 'org-%'");
await client.query("DELETE FROM organization_facilities WHERE org_id LIKE 'org-%'");
await client.query("DELETE FROM organizations WHERE id LIKE 'org-%'");
console.log('Cleared partial demo data');
await client.end();
