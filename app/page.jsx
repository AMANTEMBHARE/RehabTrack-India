import Link from 'next/link';

export const metadata = { title: 'RehabTrack India - Rehabilitation program analytics for Indian prisons' };

export default function Home() {
  return <>
    <link rel="stylesheet" href="/assets/site-shell.css?v=account-regular-1" />
    <link rel="stylesheet" href="/assets/home.css" />

    {/* ---- Header ---- */}
    <header className="site-header tpw-header noprint">
      <a href="/" className="logo" aria-label="RehabTrack India home">
        <img src="/assets/img/rehabtrack-logo.svg" alt="RehabTrack India" width="220" />
      </a>
      <nav aria-label="Main navigation">
        <Link href="/about/">About</Link>
        <Link href="/our-members/">Our Members</Link>
        <Link href="/our-work/">Our Work</Link>
        <Link href="/our-team/">Our Team</Link>
        <Link className="login" href="/sign-in/">Member Portal</Link>
      </nav>
    </header>

    <main>

      {/* ---- Hero ---- */}
      <section className="home-hero">
        <div className="home-hero-img">
          <img src="/assets/img/mainjail.avif" alt="" />
        </div>
        <div className="home-hero-overlay">
          <div className="home-hero-content">
            <p className="home-hero-quote">We believe every person is capable of being better than their worst moment.</p>
          </div>
        </div>
      </section>

      {/* ---- Tagline ---- */}
      <section className="home-tagline">
        <div className="home-shell">
          <p>A unified data platform for community organisations offering rehabilitation programs in Indian prisons.</p>
        </div>
      </section>

      {/* ---- Three columns: problem / model / impact ---- */}
      <section className="home-three-col">
        <div className="home-shell home-three-col-inner">
          <div className="home-col">
            <h2>The Reality</h2>
            <ul>
              <li>India holds <strong>5.3 lakh+</strong> incarcerated people -- 4th largest prison population in the world</li>
              <li><strong>72.5%</strong> of incarcerated people in India were awaiting trial (2024)</li>
              <li>Maharashtra's 60 prisons were at <strong>143.9% capacity</strong> (2024)</li>
              <li>Dozens of NGOs run programs inside prisons with <strong>no shared reporting</strong></li>
            </ul>
          </div>
          <div className="home-col">
            <h2>A Model That Works</h2>
            <ul>
              <li>Community-based organisations (CBOs) achieve <strong>lower reoffending rates</strong> than institutional programs alone</li>
              <li>Educated prisoners are <strong>50% less likely</strong> to reoffend (NCRB 2022)</li>
              <li>Led by people from communities most affected by incarceration</li>
              <li>Lifelines to community upon release and reintegration</li>
            </ul>
          </div>
          <div className="home-col">
            <h2>RehabTrack Impact</h2>
            <ul>
              <li>One simple quarterly form for all member organisations</li>
              <li>Live collective dashboard for Maharashtra Prisons and MHA</li>
              <li>Program-level data by facility and ward -- visible for the first time</li>
              <li>Aligned with NCRB reporting tables and ePrisons data model</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ---- What is a CBO / photo + quote ---- */}
      <section className="home-cbo">
        <div className="home-shell home-cbo-inner">
          <div className="home-cbo-text">
            <h2>What is a member organisation?</h2>
            <p>Small, local nonprofits and field action projects with collective impact.</p>
            <div className="home-stat-pill">
              <strong>50%</strong>
              <span>lower reoffending rate among prisoners who complete education programs (NCRB 2022)</span>
            </div>
          </div>
          <div className="home-cbo-photos">
            <div className="home-photo-grid">
              <img src="/assets/img/members/jail1.jpg" alt="" />
              <img src="/assets/img/members/jail2.jpg" alt="" />
              <img src="/assets/img/members/jail3.webp" alt="" />
            </div>
          </div>
        </div>
        <div className="home-shell">
          <blockquote className="home-quote">
            <p>When you have been told you are worthless, and someone from your community shows you that you actually are worth something -- that is a transforming experience.</p>
          </blockquote>
        </div>
      </section>

      {/* ---- Triple impact ---- */}
      <section className="home-impact">
        <div className="home-shell">
          <h2 className="home-impact-title">Collective Impact Model</h2>
          <div className="home-impact-grid">
            <div className="home-impact-card">
              <span className="impact-label">Program reach</span>
              <strong className="impact-number">42,769</strong>
              <p>incarcerated people received vocational training across India (NCRB, PSI 2022). RehabTrack helps track and grow this number.</p>
            </div>
            <div className="home-impact-card">
              <span className="impact-label">Cost offset</span>
              <strong className="impact-number">₹121/day</strong>
              <p>average daily expenditure per incarcerated person (India Justice Report 2025, 2022–23).</p>
            </div>
            <div className="home-impact-card">
              <span className="impact-label">Effectiveness</span>
              <strong className="impact-number">50% less</strong>
              <p>likely to reoffend -- prisoners who complete education and vocational programs vs those who do not (NCRB 2022 study).</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- More member photos ---- */}
      <section className="home-member-photos">
        <div className="home-shell">
          <div className="home-photos-row">
            <figure>
              <img src="/assets/img/members/jail4.jpg" alt="" />
            </figure>
            <figure>
              <img src="/assets/img/members/jail5.jpg" alt="" />
            </figure>
            <figure>
              <img src="/assets/img/members/jail6.jpg" alt="" />
            </figure>
          </div>
        </div>
      </section>

      {/* ---- The 1% campaign equivalent ---- */}
      <section className="home-campaign">
        <div className="home-shell">
          <h2>The Rehabilitation Data Gap</h2>
          <ul className="home-campaign-points">
            <li>India had <strong>1,333 prisons</strong> across 36 states and UTs (2024)</li>
            <li>Dozens of NGOs operate inside them -- with <strong>no shared data system</strong></li>
            <li>Maharashtra had <strong>60 prisons</strong> and <strong>39,003 incarcerated people</strong> (2024)</li>
            <li>RehabTrack India pilots in <strong>10 Maharashtra prisons</strong> -- with a path to national scale</li>
          </ul>
          <p className="home-campaign-cta-text">While we are driven by a sense of humanity, we are grounded in data.</p>
        </div>
      </section>

      {/* ---- Advocacy / mission ---- */}
      <section className="home-mission">
        <div className="home-shell">
          <p className="home-mission-text">All incarcerated people should have access to quality rehabilitation programs.</p>
          <p className="home-mission-sub">We work to give member organisations and state administrators the data they need to advocate for more program access, better funding, and evidence-based policy -- aligned with the MHA Model Prison Manual and ePrisons.</p>
        </div>
      </section>

      {/* ---- Member portal CTA ---- */}
      <section className="home-portal">
        <div className="home-shell home-portal-inner">
          <div className="home-portal-text">
            <span className="home-portal-label">For member organisations</span>
            <h2>Reporting is now one form, once a quarter.</h2>
            <p>Member organisations submit program data through the portal -- by facility and ward, with no spreadsheet round trip. Access is invite-only.</p>
          </div>
          <Link className="home-portal-link" href="/sign-in/">Member portal &rarr;</Link>
        </div>
      </section>

    </main>

    {/* ---- Footer ---- */}
    <footer className="tpw-footer">
      <div className="tpw-footer-inner">
        <Link href="/" className="tpw-footer-logo" aria-label="RehabTrack India">
          <img src="/assets/img/rehabtrack-logo-light.svg" alt="RehabTrack India" />
        </Link>
        <nav aria-label="Footer navigation">
          <Link href="/about/">About</Link>
          <Link href="/our-members/">Our Members</Link>
          <Link href="/our-work/">Our Work</Link>
          <Link href="/our-team/">Our Team</Link>
          <Link href="/sign-in/">Member Portal</Link>
          <a href="mailto:support@rehabtrack.in">support@rehabtrack.in</a>
        </nav>
      </div>
      <div className="tpw-legal">
        <p>RehabTrack India is a rehabilitation program analytics platform, complementing the Government of India ePrisons system. Not affiliated with ePrisons, NIC, MHA, or NCRB.</p>
        <p style={{marginTop:'8px',color:'#888',fontSize:'14px'}}>Sources include NCRB Prison Statistics India and India Justice Report 2025. Cost estimates use ₹121/day per incarcerated person (2022–23).</p>
      </div>
    </footer>
  </>;
}
