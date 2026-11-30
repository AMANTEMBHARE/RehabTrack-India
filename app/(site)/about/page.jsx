import SiteShell from '../site-shell.jsx';

export const metadata = { title: 'About - RehabTrack India' };

export default function About() {
  return <SiteShell active="about">
    <section className="site-hero">
      <div className="site-shell">
        <span className="site-eyebrow">About RehabTrack India</span>
        <h1>A data layer for rehabilitation programs across Indian prisons</h1>
        <p className="site-lead">RehabTrack India is a quarterly reporting and analytics platform that helps community-based organisations and prison administrators track rehabilitation program outcomes -- complementing the Government of India's ePrisons system with program-level impact data it was never designed to capture.</p>
      </div>
    </section>

    <section className="site-section">
      <div className="site-shell site-two-col">
        <div>
          <h2>The problem we solve</h2>
          <p>India had 1,333 prisons in 2024. In 2023, its incarcerated population exceeded 5.3 lakh (NCRB), the fourth-largest in the world. In 2024, 72.5% of incarcerated people in India were awaiting trial. Maharashtra held 39,003 incarcerated people across 60 prisons at 143.9% capacity (2024).</p>
          <p>Dozens of NGOs, field action projects, and government welfare programmes run education, vocational training and legal-aid programmes inside these prisons every quarter. But there is no single place to report, aggregate or compare their outcomes. Each organisation keeps its own spreadsheets. No one can see the collective picture.</p>
          <p>RehabTrack India changes that. It is a lightweight, browser-based submission portal where member organisations file quarterly returns -- by program, by facility, by ward -- and administrators see aggregated totals in real time.</p>
        </div>
        <div>
          <div className="site-stat-card">
            <strong>5,30,000+</strong>
            <span>incarcerated people across India (NCRB 2023)</span>
          </div>
          <div className="site-stat-card">
            <strong>72.5%</strong>
            <span>of incarcerated people in India were awaiting trial (2024)</span>
          </div>
          <div className="site-stat-card">
            <strong>42,769</strong>
            <span>incarcerated people received vocational training (NCRB, PSI 2022)</span>
          </div>
          <div className="site-stat-card">
            <strong>50%</strong>
            <span>lower reoffending rate among educated prisoners (NCRB 2022 study)</span>
          </div>
        </div>
      </div>
    </section>

    <section className="site-section site-section-alt">
      <div className="site-shell">
        <h2>How it works</h2>
        <div className="site-steps">
          <div className="site-step">
            <h3><span className="step-num">1</span>Member organisations log data</h3>
            <p>Each quarter, every member organisation uses the secure portal to submit participant counts, program hours and completion rates -- broken down by facility and ward.</p>
          </div>
          <div className="site-step">
            <h3><span className="step-num">2</span>Data is validated and stored</h3>
            <p>Submissions are validated instantly against the facility registry and stored in a structured database. Every submission has a reference ID for traceability.</p>
          </div>
          <div className="site-step">
            <h3><span className="step-num">3</span>Administrators see the full picture</h3>
            <p>Maharashtra Prisons &amp; Correctional Services and MHA-authorised staff see collective totals, quarterly trends, and facility-level breakdowns on the live dashboard.</p>
          </div>
          <div className="site-step">
            <h3><span className="step-num">4</span>Complements ePrisons -- not a replacement</h3>
            <p>ePrisons (NIC) manages inmate records, warrants and court dates. RehabTrack India adds the rehabilitation program analytics layer that ePrisons does not cover.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="site-section">
      <div className="site-shell">
        <h2>Policy context</h2>
        <div className="site-two-col">
          <div>
            <h3>MHA Model Prison Manual 2016</h3>
            <p>The Ministry of Home Affairs' Model Prison Manual mandates rehabilitation as a core correctional objective. Chapter 27 requires prisons to maintain records of educational and vocational programs. RehabTrack India operationalises that mandate digitally, making quarterly reporting a one-click process rather than a paper exercise.</p>
            <a className="site-link" href="https://mha.gov.in/en/division_of_mha/bureau-of-police-research-and-development/prison-reforms" target="_blank" rel="noopener noreferrer">MHA Prison Reforms →</a>
          </div>
          <div>
            <h3>NCRB Prison Statistics India</h3>
            <p>The National Crime Records Bureau publishes annual Prison Statistics India reports. RehabTrack India's data model is aligned with NCRB's Table 10.2 (vocational training) and Table 10.4 (rehabilitation support) so that member organisation data can feed directly into national reporting.</p>
            <a className="site-link" href="https://ncrb.gov.in/en/prison-statistics-india" target="_blank" rel="noopener noreferrer">NCRB Prison Statistics →</a>
          </div>
        </div>
      </div>
    </section>
  </SiteShell>;
}
