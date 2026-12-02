import { NGO_ORGANIZATIONS, STATE_ORGANIZATIONS } from '../data/organizations.js';

function OrgLogo({ logoId }) {
  if (logoId === 'serfor') {
    return (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="32" cy="32" r="29" fill="#1b6e37" />
        <path d="M32 13C23 20 20 30 24 39C28 38 31 35 32 31C33 35 36 38 40 39C44 30 41 20 32 13Z" fill="#8ce02c" />
        <path d="M32 23V49M32 37L26 32M32 34L38 29" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
        <text x="32" y="57" textAnchor="middle" fill="#ffffff" fontFamily="Poppins, sans-serif" fontSize="8" fontWeight="700">SERFOR</text>
      </svg>
    );
  }
  if (logoId === 'sernanp') {
    return (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="3" y="3" width="58" height="58" rx="14" fill="#0d5b44" />
        <circle cx="44" cy="20" r="6" fill="#f7c948" />
        <path d="M10 43L23 23L34 37L42 29L54 43H10Z" fill="#52b788" />
        <path d="M12 45C22 41 42 41 52 45" stroke="#8ce02c" strokeWidth="2.6" strokeLinecap="round" />
        <text x="32" y="56" textAnchor="middle" fill="#ffffff" fontFamily="Poppins, sans-serif" fontSize="7.5" fontWeight="700">SERNANP</text>
      </svg>
    );
  }
  if (logoId === 'fema') {
    return (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="32" cy="32" r="29" fill="#153c66" />
        <path d="M32 14V44M21 22H43M23 44H41" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M21 22L16 33H26L21 22ZM43 22L38 33H48L43 22Z" fill="#70d6ff" />
        <text x="32" y="56" textAnchor="middle" fill="#ffffff" fontFamily="Poppins, sans-serif" fontSize="8.5" fontWeight="700">FEMA</text>
      </svg>
    );
  }
  if (logoId === 'pnp') {
    return (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M32 6L52 14V31C52 44 43 53 32 58C21 53 12 44 12 31V14L32 6Z" fill="#184d2b" stroke="#f7c948" strokeWidth="2.5" />
        <path d="M32 18C26 22 25 29 29 35C34 34 38 28 38 22C36 20 34 19 32 18Z" fill="#8ce02c" />
        <text x="32" y="48" textAnchor="middle" fill="#ffffff" fontFamily="Poppins, sans-serif" fontSize="8" fontWeight="700">PNP</text>
      </svg>
    );
  }
  if (logoId === 'wwf') {
    return (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="32" cy="32" r="29" fill="#ffffff" stroke="#1f2937" strokeWidth="2.5" />
        <circle cx="20" cy="18" r="6" fill="#111827" />
        <circle cx="44" cy="18" r="6" fill="#111827" />
        <ellipse cx="32" cy="31" rx="14" ry="12" fill="#ffffff" stroke="#111827" strokeWidth="2" />
        <ellipse cx="26" cy="29" rx="4" ry="5" transform="rotate(-15 26 29)" fill="#111827" />
        <ellipse cx="38" cy="29" rx="4" ry="5" transform="rotate(15 38 29)" fill="#111827" />
        <circle cx="26" cy="28" r="1.4" fill="#ffffff" />
        <circle cx="38" cy="28" r="1.4" fill="#ffffff" />
        <ellipse cx="32" cy="35" rx="3" ry="2" fill="#111827" />
        <text x="32" y="55" textAnchor="middle" fill="#111827" fontFamily="Poppins, sans-serif" fontSize="8.5" fontWeight="800">WWF</text>
      </svg>
    );
  }
  if (logoId === 'acca') {
    return (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="32" cy="32" r="29" fill="#0f5c54" />
        <path d="M16 40C22 28 34 20 48 18C44 31 35 41 20 44L16 40Z" fill="#7be0ad" />
        <path d="M22 42L42 22" stroke="#0f5c54" strokeWidth="2.2" strokeLinecap="round" />
        <text x="32" y="56" textAnchor="middle" fill="#ffffff" fontFamily="Poppins, sans-serif" fontSize="8.5" fontWeight="700">ACCA</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="16" fill="#0f6c96" />
      <circle cx="32" cy="27" r="13" fill="#4dd0e1" />
      <path d="M23 27C27 21 35 20 40 24C37 31 30 35 24 32L23 27Z" fill="#8ce02c" />
      <text x="32" y="54" textAnchor="middle" fill="#ffffff" fontFamily="Poppins, sans-serif" fontSize="9" fontWeight="700">SPDA</text>
    </svg>
  );
}

function OrganizationCard({ org, isNgo }) {
  return (
    <article className={`org-card ${isNgo ? 'org-card-ngo' : ''}`}>
      <div className="org-brand-head">
        <div className="org-logo-wrap" title={org.logoTitle}>
          <OrgLogo logoId={org.logoId} />
        </div>
        <span className={`org-badge ${isNgo ? 'org-badge-ngo' : 'org-badge-state'}`}>
          {org.badge}
        </span>
      </div>
      <h4 className="org-name">{org.name}</h4>
      <p className="org-desc">{org.description}</p>
      <ul className="org-contacts">
        {org.contacts.map((c) => (
          <li key={`${org.id}-${c.label}`}>
            <strong>{c.label}:</strong>{' '}
            {c.href ? (
              <a
                href={c.href}
                target={c.external ? '_blank' : undefined}
                rel={c.external ? 'noopener noreferrer' : undefined}
              >
                {c.value}
              </a>
            ) : (
              c.value
            )}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function OrganizationsSection() {
  return (
    <section id="organizaciones" className="orgs-section">
      <div className="orgs-wave-top" aria-hidden="true">
        <svg viewBox="0 0 1440 50" preserveAspectRatio="none">
          <path d="M0,0 L1440,0 L1440,22 C1210,48 970,8 710,30 C450,50 210,12 0,34 Z" fill="#f8f6ee" />
        </svg>
      </div>

      <div className="container">
        <div className="section-header">
          <svg className="section-header-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" />
          </svg>
          <h2 className="section-title">Protección de la Vida Silvestre en el Perú</h2>
          <div className="section-line" aria-hidden="true" />
        </div>

        <p className="orgs-intro">
          Identifica por su logotipo y contacta directamente a las entidades del Estado peruano y
          organizaciones de conservación que protegen la fauna amazónica, reciben denuncias y
          defienden nuestra biodiversidad.
        </p>

        <h3 className="orgs-subtitle">Autoridades Oficiales y Canales de Denuncia</h3>
        <div className="orgs-grid orgs-grid-state">
          {STATE_ORGANIZATIONS.map((org) => (
            <OrganizationCard key={org.id} org={org} isNgo={false} />
          ))}
        </div>

        <h3 className="orgs-subtitle">Organizaciones de Conservación y Defensa Ambiental</h3>
        <div className="orgs-grid orgs-grid-ngo">
          {NGO_ORGANIZATIONS.map((org) => (
            <OrganizationCard key={org.id} org={org} isNgo />
          ))}
        </div>
      </div>
    </section>
  );
}
