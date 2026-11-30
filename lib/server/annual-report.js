export async function annualReportData(db, year, orgId) {
  const { rows } = await db.query(`
    WITH latest AS (
      SELECT DISTINCT ON (org_id, reporting_quarter) id, reporting_quarter
      FROM submissions
      WHERE reporting_year = $1 AND reporting_quarter BETWEEN 1 AND 4
        AND ($2::text IS NULL OR org_id = $2)
      ORDER BY org_id, reporting_quarter, received_at DESC NULLS LAST, id DESC
    )
    SELECT reporting_quarter AS quarter, count(*) AS filings,
           sum(t.programs) AS programs, sum(t.participants) AS enrolled,
           sum(t.participants_completed) AS completed,
           sum(t.participant_hours_delivered) AS hours
    FROM latest JOIN submission_report_totals t ON t.submission_id = latest.id
    GROUP BY reporting_quarter ORDER BY reporting_quarter
  `, [year, orgId]);
  return rows;
}

export function annualReportPdf({ year, organization, generated, rows }) {
  const format = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });
  const columns = ['filings', 'programs', 'enrolled', 'completed', 'hours'];
  const positions = [144, 230, 318, 405, 503];
  const commands = [];
  function label(x, y, size, value) {
    const safe = String(value).normalize('NFKD').replace(/\p{M}/gu, '')
      .replace(/[^\x20-\x7e]/g, '?').replace(/[()\\]/g, '\\$&');
    commands.push(`BT /F1 ${size} Tf ${x} ${y} Td (${safe}) Tj ET`);
  }
  commands.push('0.10 0.25 0.17 rg 0 620 612 172 re f', '1 1 1 rg');
  label(42, 744, 14, 'REHABTRACK INDIA');
  label(42, 699, 28, `${year} Annual Impact Report`);
  label(42, 666, 13, organization.slice(0, 75));
  label(42, 641, 10, `Generated ${generated.toISOString().slice(0, 10)} (UTC)`);
  commands.push('0.10 0.25 0.17 rg');
  label(42, 585, 13, 'Demo reporting data');
  label(42, 552, 18, 'Quarterly reporting summary');
  label(42, 516, 10, 'Quarter');
  ['Filings', 'Program entries', 'Enrollments', 'Completions', 'Participant hrs']
    .forEach((heading, index) => label(positions[index], 516, 10, heading));
  const annual = columns.map(() => 0);
  for (let quarter = 1; quarter <= 4; quarter++) {
    const y = 516 - 33 * quarter;
    const row = rows.find(record => record.quarter === quarter);
    label(42, y, 12, `Q${quarter}`);
    columns.forEach((column, index) => {
      annual[index] += Number(row?.[column] ?? 0);
      label(positions[index], y, 11, row ? format.format(row[column]) : '-');
    });
  }
  label(42, 351, 12, 'Annual total');
  annual.forEach((value, index) => label(positions[index], 351, 11, rows.length ? format.format(value) : '-'));
  if (!rows.length) label(42, 312, 12, 'No submissions were found for this reporting year.');
  label(42, 270, 10, 'Totals use the latest filing from each organization in each reporting quarter.');
  label(42, 252, 10, 'Counts are summed across quarters. The same program or person may appear more than once.');
  label(42, 234, 10, 'Participant hours are course hours multiplied by reported completions.');

  const stream = commands.join('\n') + '\n';
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    `<< /Length ${stream.length} >>\nstream\n${stream}endstream`,
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = objects.map((object, index) => {
    const offset = pdf.length;
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
    return offset;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets) pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(pdf, 'ascii');
}
