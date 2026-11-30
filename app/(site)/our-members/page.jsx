import SiteShell from '../site-shell.jsx';

export const metadata = { title: 'Our Members - RehabTrack India' };

const members = [
  {
    name: 'Prayas (TISS)',
    type: 'Field Action Project - Tata Institute of Social Sciences',
    description: 'Prayas is a field action project of TISS Mumbai running since 1990. It works with prisoners, children of women prisoners, and people in conflict with the law across Maharashtra. Prayas operates welfare and rehabilitation programmes in Yerwada, Byculla, Thane, Nashik and Nagpur central prisons, in collaboration with the Maharashtra Prison Department.',
    focus: ['Prisoner welfare', 'Legal aid', 'Children of prisoners', 'Reintegration'],
    region: 'Maharashtra',
    website: 'https://www.tiss.ac.in/view/11/projects/prayas/',
  },
  {
    name: 'Maharashtra Prisons and Correctional Services',
    type: 'Government - State Prison Administration',
    description: 'The Inspector General of Prisons, Maharashtra, oversees 60 prisons housing 38,000+ inmates. The department coordinates with NGOs and welfare organisations to deliver rehabilitation programmes and is the primary institutional partner for the RehabTrack India Maharashtra pilot.',
    focus: ['Prison administration', 'Vocational training', 'Open prisons', 'Welfare programmes'],
    region: 'Maharashtra',
    website: 'https://mahaprisons.gov.in/en/',
  },
  {
    name: 'iCall (TISS)',
    type: 'Mental Health Initiative - Tata Institute of Social Sciences',
    description: 'iCall is a psychosocial helpline and counselling service run by TISS. It supports mental health programmes inside correctional facilities, providing counselling support to incarcerated individuals and their families. Active in Maharashtra prisons.',
    focus: ['Mental health', 'Counselling', 'Psychosocial support', 'Family welfare'],
    region: 'Maharashtra',
    website: 'https://icallhelpline.org',
  },
  {
    name: 'Human Rights Law Network (HRLN)',
    type: 'Legal Aid Organisation - National',
    description: 'HRLN provides free legal representation and aid to prisoners across India, with a focus on undertrial prisoners who have been held longer than their maximum sentence. Active in multiple states including Maharashtra, Delhi and Uttar Pradesh.',
    focus: ['Legal aid', 'Undertrial rights', 'Prison litigation', 'Human rights'],
    region: 'Pan-India',
    website: 'https://hrln.org',
  },
  {
    name: 'Parivartan (NAB)',
    type: 'Rehabilitation Programme - Mumbai',
    description: 'Parivartan runs skill development and vocational training programmes for marginalised prisoners in Maharashtra, working toward economic independence post-release. Operates in Arthur Road and Thane central prisons.',
    focus: ['Vocational training', 'Skill development', 'Economic reintegration'],
    region: 'Maharashtra',
    website: '#',
  },
  {
    name: 'Khoj (Aarambh)',
    type: 'Child Rights Organisation - Mumbai',
    description: 'Khoj works with children in conflict with the law across Maharashtra observation homes and special homes. Programmes include psychosocial support, education, and life-skills training aligned with the Juvenile Justice Act.',
    focus: ['Juvenile justice', 'Education', 'Life skills', 'Psychosocial support'],
    region: 'Maharashtra',
    website: 'https://aarambhindia.org',
  },
  {
    name: 'Society for the Promotion of Youth and Masses (SPYM)',
    type: 'De-addiction and Rehabilitation - Delhi / Haryana',
    description: 'SPYM runs de-addiction and mental health programmes inside Tihar and other Delhi prisons. It is one of the longest-running NGO partners of Delhi Prisons Department, with programmes covering substance abuse rehabilitation and vocational training.',
    focus: ['De-addiction', 'Mental health', 'Vocational training', 'Post-release support'],
    region: 'Delhi / Haryana',
    website: 'https://spym.org',
  },
  {
    name: 'Vidhi Centre for Legal Policy',
    type: 'Legal Research Organisation - National',
    description: 'Vidhi conducts policy research on prison reform and undertrial detention in India. Its work informs national-level reform, including analysis of the Model Prison Manual and state-level implementation gaps. Partner in the RehabTrack India policy advisory group.',
    focus: ['Policy research', 'Prison reform', 'Undertrial rights', 'Legislative reform'],
    region: 'Pan-India',
    website: 'https://vidhilegalpolicy.in',
  },
];

export default function OurMembers() {
  return <SiteShell active="our-members">
    <section className="site-hero">
      <div className="site-shell">
        <span className="site-eyebrow">Our Members</span>
        <h1>Organisations working inside Indian prisons</h1>
        <p className="site-lead">RehabTrack India member organisations run rehabilitation, education, legal aid and vocational training programmes across Indian correctional facilities. Together, they reach tens of thousands of incarcerated people every quarter.</p>
      </div>
    </section>

    <section className="site-section">
      <div className="site-shell">
        <div className="members-grid">
          {members.map(member => (
            <article key={member.name} className="member-card">
              <div className="member-header">
                <div>
                  <h2>{member.name}</h2>
                  <p className="member-type">{member.type}</p>
                </div>
                <span className="member-region">{member.region}</span>
              </div>
              <p className="member-desc">{member.description}</p>
              <div className="member-footer">
                <div className="member-tags">
                  {member.focus.map(tag => <span key={tag} className="member-tag">{tag}</span>)}
                </div>
                {member.website !== '#' && (
                  <a className="member-link" href={member.website} target="_blank" rel="noopener noreferrer">
                    Visit website &rarr;
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="members-join">
          <h2>Is your organisation working in Indian prisons?</h2>
          <p>RehabTrack India is open to NGOs, field action projects and government welfare programmes running rehabilitation, education, legal aid or vocational training programmes in any Indian correctional facility. Members get a secure account and access to the collective dashboard.</p>
          <a className="site-btn" href="mailto:support@rehabtrack.in">Get in touch &rarr;</a>
        </div>
      </div>
    </section>
  </SiteShell>;
}
