import SiteShell from '../site-shell.jsx';

export const metadata = { title: 'Our Team - RehabTrack India' };

const partners = [
  {
    name: 'Ministry of Home Affairs (MHA)',
    role: 'National policy guidance on prison reforms and the Model Prison Manual 2016. MHA ePrisons initiative (via NIC) is the operational layer RehabTrack India complements.',
    link: 'https://mha.gov.in/en/division_of_mha/bureau-of-police-research-and-development/prison-reforms',
  },
  {
    name: 'Maharashtra Prisons and Correctional Services',
    role: 'State-level institutional partner. Provides facility data, coordinates with member NGOs operating in Maharashtra prisons, and is the primary government counterpart for the Phase 1 pilot.',
    link: 'https://mahaprisons.gov.in/en/',
  },
  {
    name: 'Prayas - Tata Institute of Social Sciences',
    role: 'Field partner with over three decades of direct prison welfare work in Maharashtra. Prayas provides on-the-ground knowledge that informs the platform design and validates its data model.',
    link: 'https://www.tiss.ac.in/view/11/projects/prayas/',
  },
  {
    name: 'National Crime Records Bureau (NCRB)',
    role: 'RehabTrack India data model is aligned with NCRB Prison Statistics India tables (10.2, 10.4) so that member data can flow upstream into national reporting without duplication.',
    link: 'https://ncrb.gov.in/en/prison-statistics-india',
  },
  {
    name: 'ePrisons - National Informatics Centre (NIC)',
    role: 'ePrisons manages inmate records, court date tracking and warrant management. RehabTrack India is positioned as a complementary analytics layer for rehabilitation program outcomes, not a replacement.',
    link: 'https://eprisons.nic.in',
  },
];

export default function OurTeam() {
  return <SiteShell active="our-team">
    <section className="site-hero">
      <div className="site-shell">
        <span className="site-eyebrow">Our Team</span>
        <h1>Built with people who know Indian prisons</h1>
        <p className="site-lead">RehabTrack India was built through a collaboration between technologists and practitioners -- people with direct experience in Maharashtra correctional system and India prison reform movement.</p>
      </div>
    </section>

    <section className="site-section site-section-alt">
      <div className="site-shell">
        <h2>Institutional partners</h2>
        <p className="site-lead-sm">RehabTrack India works within India existing criminal justice and prison reform ecosystem. These are the institutions whose frameworks and data we build on.</p>
        <div className="partner-list">
          {partners.map(partner => (
            <div key={partner.name} className="partner-card">
              <h3>{partner.name}</h3>
              <p>{partner.role}</p>
              <a className="site-link" href={partner.link} target="_blank" rel="noopener noreferrer">Learn more &rarr;</a>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="site-section">
      <div className="site-shell site-cta-block">
        <div>
          <h2>Work with us</h2>
          <p>We are actively looking for NGO partners, state prison administrators, and policy researchers to join the RehabTrack India pilot. If you work in Indian prisons and want better data, we want to hear from you.</p>
          <a className="site-btn" href="mailto:support@rehabtrack.in">Get in touch &rarr;</a>
        </div>
      </div>
    </section>
  </SiteShell>;
}
