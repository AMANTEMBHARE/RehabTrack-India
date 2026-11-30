import SiteShell from '../site-shell.jsx';

export const metadata = { title: 'Our Work - RehabTrack India' };

const pilotPrisons = [
  ['Yerwada Central Prison, Pune', 'Maharashtra largest prison, housing ~6,000 people. Multiple NGO programmes active.'],
  ['Arthur Road Central Prison, Mumbai', 'High-profile undertrial facility. Critical need for legal aid and literacy programmes.'],
  ['Nagpur Central Prison', 'Central India main facility. Vocational training programmes run by multiple partners.'],
  ['Nashik Road Central Prison', 'Major facility with active de-addiction and skill development programmes.'],
  ['Thane Central Prison', 'Urban facility serving Mumbai metropolitan region. Active women\'s programmes.'],
  ['Byculla District Prison, Mumbai', 'Women-only facility. Prayas TISS runs welfare and reintegration programmes here.'],
  ['Aurangabad District Prison', 'Marathwada region hub. Education and legal aid programmes active.'],
  ['Kolhapur Central Prison', 'Western Maharashtra. Vocational training programmes run quarterly.'],
  ['Amravati Central Prison', 'Vidarbha region. Active collaboration with local NGOs on skills programmes.'],
  ['Solapur Central Prison', 'South Maharashtra. Increasing NGO engagement in education programmes.'],
];

const features = [
  ['Quarterly data submission', 'Member organisations submit participant counts, course hours and completion rates for every program at every facility and ward. The form guides users through each step and validates data before submission.'],
  ['Live collective dashboard', 'Administrators see aggregated totals across all member organisations -- total participants, completion rates, program counts, and quarterly trends -- updated the moment a submission lands.'],
  ['Facility and ward breakdown', 'Data is recorded at the ward level, not just the prison level. This means programme coverage gaps -- wards with no active programme -- become visible for the first time.'],
  ['Impact estimation', 'The dashboard estimates training impact days and correctional cost offsets based on program completion data, using NCRB published per-day incarceration cost of approximately Rs. 1,200/day.'],
  ['ePrisons-compatible data model', 'RehabTrack India facility codes and data structure are aligned with ePrisons (NIC) and NCRB reporting tables, so data can flow upstream into national reporting without manual re-entry.'],
  ['Invite-only secure access', 'Each member organisation has its own account. Organisation admins manage their own members. No organisation can see another individual numbers -- only combined totals are shared collectively.'],
];

export default function OurWork() {
  return <SiteShell active="our-work">
    <section className="site-hero">
      <div className="site-shell">
        <span className="site-eyebrow">Our Work</span>
        <h1>Turning quarterly reports into policy evidence</h1>
        <p className="site-lead">RehabTrack India collects program-level data from member organisations every quarter and surfaces collective insights that no single organisation can see on its own.</p>
      </div>
    </section>

    <section className="site-section">
      <div className="site-shell">
        <h2>What the platform does</h2>
        <div className="site-feature-grid">
          {features.map(([title, desc], index) => (
            <div className="site-feature" key={title}>
              <h3><span className="step-num" aria-hidden="true">{index + 1}</span>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="site-section site-section-alt">
      <div className="site-shell">
        <h2>Maharashtra pilot -- Phase 1</h2>
        <p className="site-lead-sm">The first phase of RehabTrack India focuses on Maharashtra 10 central and district prisons, in collaboration with Maharashtra Prisons and Correctional Services and member organisations already active in those facilities.</p>
        <div className="site-pilot-grid">
          {pilotPrisons.map(([name, desc]) => (
            <div className="site-pilot-card" key={name}>
              <h3>{name}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="site-section">
      <div className="site-shell site-cta-block">
        <div>
          <h2>Ready to join the pilot?</h2>
          <p>If your organisation runs rehabilitation programmes in Maharashtra prisons and wants to be part of Phase 1, reach out to us. Members get a secure account, a simple submission form, and access to the collective dashboard.</p>
          <a className="site-btn" href="mailto:support@rehabtrack.in">Contact us to join &rarr;</a>
        </div>
      </div>
    </section>
  </SiteShell>;
}
