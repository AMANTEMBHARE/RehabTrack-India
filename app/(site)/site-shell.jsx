import Link from 'next/link';

const navLinks = [
  ['About', '/about/'],
  ['Our Members', '/our-members/'],
  ['Our Work', '/our-work/'],
  ['Our Team', '/our-team/'],
];

export default function SiteShell({ children, active }) {
  return <>
    <header className="site-header tpw-header noprint">
      <Link href="/" className="logo" aria-label="RehabTrack India home">
        <img src="/assets/img/rehabtrack-logo.svg" alt="RehabTrack India" width="220" />
      </Link>
      <nav aria-label="Main navigation">
        {navLinks.map(([label, href]) => (
          <Link key={href} href={href} aria-current={active === href.replace(/\//g, '-').replace(/^-|-$/g, '') ? 'page' : undefined}>
            {label}
          </Link>
        ))}
        <Link className="login" href="/sign-in/">Member Portal</Link>
      </nav>
    </header>

    <main>{children}</main>

    <footer className="tpw-footer">
      <div className="tpw-footer-inner">
        <Link href="/" className="tpw-footer-logo" aria-label="RehabTrack India">
          <img src="/assets/img/rehabtrack-logo-light.svg" alt="RehabTrack India" />
        </Link>
        <nav aria-label="Footer navigation">
          {navLinks.map(([label, href]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
          <Link href="/sign-in/">Member Portal</Link>
          <a href="mailto:support@rehabtrack.in">support@rehabtrack.in</a>
        </nav>
      </div>
      <div className="tpw-legal">
        <p>RehabTrack India is a rehabilitation program analytics platform, complementing the Government of India ePrisons system. It is not affiliated with ePrisons, NIC, MHA, NCRB, or any government body.</p>
        <p style={{marginTop: '8px', color: '#888'}}>Sources include NCRB Prison Statistics India and India Justice Report 2025. Cost estimates use ₹121/day per incarcerated person (2022–23).</p>
      </div>
    </footer>
  </>;
}
