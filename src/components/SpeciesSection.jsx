import { SPECIES_LIST } from '../data/species.js';

export default function SpeciesSection({ onSelectSpecies }) {
  return (
    <section id="especies" className="species-section">
      <div className="container">
        <div className="section-header">
          <svg className="section-header-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <circle cx="6" cy="9" r="2.1" />
            <circle cx="10.2" cy="5.8" r="2.1" />
            <circle cx="14.8" cy="5.8" r="2.1" />
            <circle cx="19" cy="9" r="2.1" />
            <path d="M12.5 11.2c-3.1 0-5.8 2.5-5.8 5.2 0 1.9 1.5 3.1 3.4 3.1 1 0 1.7-.4 2.4-.4s1.4.4 2.4.4c1.9 0 3.4-1.2 3.4-3.1 0-2.7-2.7-5.2-5.8-5.2z" />
          </svg>
          <h2 className="section-title">Especies en peligro</h2>
          <div className="section-line" aria-hidden="true" />
          <svg className="section-rays" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M6 12L12 5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M14 16L24 10" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M17 22L28 21" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
        </div>

        <div className="species-grid">
          {SPECIES_LIST.map((sp) => (
            <article key={sp.id} className="species-card">
              <div className="species-media">
                <div className="species-img-wrap">
                  <img
                    src={sp.image}
                    alt={sp.alt}
                    className={sp.imgPosition === 'top' ? 'img-focus-top' : undefined}
                  />
                </div>
                <span className="species-badge">{sp.badge}</span>
              </div>
              <p className="species-desc">{sp.shortDesc}</p>
              <button
                type="button"
                className="species-more"
                onClick={() => onSelectSpecies(sp)}
              >
                Ver ficha educativa →
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
