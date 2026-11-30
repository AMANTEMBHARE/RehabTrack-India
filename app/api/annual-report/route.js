import { annualReportData, annualReportPdf } from '../../../lib/server/annual-report.js';
import { database } from '../../../lib/server/db.js';
import { reportingAccess } from '../../../lib/server/reporting-access.js';

export const runtime = 'nodejs';

const headers = { 'Cache-Control': 'private, no-store' };

export async function GET(request) {
  if (process.env.DEMO_MODE !== 'true') {
    return Response.json({ error: 'Annual reports are unavailable.' }, { status: 503, headers });
  }
  const params = new URL(request.url).searchParams;
  const generated = new Date();
  const year = params.get('year') ?? new Intl.DateTimeFormat('en-IN', {
    year: 'numeric', timeZone: 'Asia/Kolkata',
  }).format(generated);
  if (!/^[1-9]\d{3}$/.test(year)) {
    return Response.json({ error: 'Enter a four-digit reporting year.' }, { status: 400, headers });
  }

  try {
    const orgId = params.get('org');
    const access = await reportingAccess(request.headers, orgId);
    if (access.status || access.demo) {
      return Response.json({ error: access.error || 'Sign in first.' }, {
        status: access.status || 401, headers,
      });
    }
    const scope = access.staff && !orgId ? null : orgId || access.orgId;
    let organization = 'Combined report';
    if (scope) {
      const { rows: [org] } = await database().query('SELECT name FROM organizations WHERE id = $1', [scope]);
      if (!org) return Response.json({ error: 'Organization not found.' }, { status: 404, headers });
      organization = org.name;
    }
    const rows = await annualReportData(database(), Number(year), scope);
    return new Response(annualReportPdf({ year, organization, generated, rows }), {
      headers: {
        ...headers,
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="rehabtrack-annual-report-${year}.pdf"`,
      },
    });
  } catch (error) {
    console.error('Annual report failed:', error.code || error.name);
    return Response.json({ error: 'Could not generate your annual report. Please try again.' }, {
      status: 503, headers,
    });
  }
}
