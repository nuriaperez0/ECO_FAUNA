import { useState } from 'react';

export default function NavbarHero({ onOpenModal }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleModalNav = (modalId) => {
    closeMenu();
    onOpenModal(modalId);
  };

  return (
    <header id="inicio" className="hero-wrapper">
      <div className="hero-overlay" aria-hidden="true" />

      <div className="navbar-wrap">
        <nav className="navbar" aria-label="Navegación principal">
          <a href="#inicio" className="brand" aria-label="EcoFauna - Inicio" onClick={closeMenu}>
            <svg
              className="brand-wordmark"
              viewBox="0 0 210 62"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="EcoFauna"
            >
              {/* Hojas superiores sobre la última 'a' */}
              <path d="M180 17C173 9 174 2 181 1C186 5 186 12 180 17Z" fill="#6cc71d" />
              <path d="M185 18C188 9 195 4 202 5C199 13 192 17 185 18Z" fill="#9be73f" />
              {/* Letras Eco */}
              <text
                x="4"
                y="41"
                fill="#ffffff"
                fontFamily="Fredoka, Poppins, sans-serif"
                fontSize="36"
                fontWeight="700"
                letterSpacing="-0.5"
              >
                Ec
              </text>
              {/* 'o' con huella */}
              <circle cx="57" cy="30" r="12" fill="#87db26" />
              <circle cx="52.5" cy="25.5" r="1.6" fill="#ffffff" />
              <circle cx="57" cy="23.8" r="1.6" fill="#ffffff" />
              <circle cx="61.5" cy="25.5" r="1.6" fill="#ffffff" />
              <path
                d="M52.5 32.5c0-2.5 2-4.2 4.5-4.2s4.5 1.7 4.5 4.2c0 1.8-1.4 3-3 3-.7 0-1.1-.4-1.5-.4s-.8.4-1.5.4c-1.6 0-3-1.2-3-3z"
                fill="#ffffff"
              />
              {/* Letras Fauna */}
              <text
                x="72"
                y="41"
                fill="#87db26"
                fontFamily="Fredoka, Poppins, sans-serif"
                fontSize="36"
                fontWeight="700"
                letterSpacing="-0.5"
              >
                Fauna
              </text>
              {/* Swoosh curvo inferior */}
              <path
                d="M6 53C56 44 132 44 196 53C134 49 60 49 6 53Z"
                fill="#87db26"
              />
            </svg>
          </a>

          <input
            type="checkbox"
            id="nav-toggle"
            className="nav-toggle"
            checked={menuOpen}
            onChange={(e) => setMenuOpen(e.target.checked)}
            aria-label="Abrir menú de navegación"
          />
          <label htmlFor="nav-toggle" className="nav-toggle-btn" aria-hidden="true">
            <span />
            <span />
            <span />
          </label>

          <div className="nav-menu">
            <ul className="nav-links">
              <li>
                <a href="#inicio" className="nav-link active" onClick={closeMenu}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 3.2L3 10.6V21h6.2v-6h5.6v6H21V10.6L12 3.2z" />
                  </svg>
                  Inicio
                </a>
              </li>
              <li>
                <a href="#especies" className="nav-link" onClick={closeMenu}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <circle cx="6.5" cy="9.5" r="2" />
                    <circle cx="10.5" cy="6.5" r="2" />
                    <circle cx="14.5" cy="6.5" r="2" />
                    <circle cx="18.5" cy="9.5" r="2" />
                    <path d="M12.5 11.5c-3 0-5.5 2.4-5.5 5 0 1.8 1.4 3 3.2 3 1 0 1.7-.4 2.3-.4s1.3.4 2.3.4c1.8 0 3.2-1.2 3.2-3 0-2.6-2.5-5-5.5-5z" />
                  </svg>
                  Especies
                </a>
              </li>
              <li>
                <a href="#proteger" className="nav-link" onClick={closeMenu}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2L4 5.5v6.2c0 5.1 3.4 9.7 8 11.3 4.6-1.6 8-6.2 8-11.3V5.5L12 2zm-1 13.5l-3.2-3.2 1.4-1.4 1.8 1.8 4.2-4.2 1.4 1.4-5.6 5.6z" />
                  </svg>
                  Proteger
                </a>
              </li>
              <li>
                <a href="#videos" className="nav-link" onClick={closeMenu}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17 10.5V7a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h12a1 1 0 001-1v-3.5l4 4v-11l-4 4z" />
                  </svg>
                  Videos
                </a>
              </li>
              <li>
                <a href="#organizaciones" className="nav-link" onClick={closeMenu}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" />
                  </svg>
                  Perú
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className="nav-link"
                  onClick={() => handleModalNav('modal-nosotros')}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                  </svg>
                  Nosotros
                </button>
              </li>
            </ul>

            <div className="nav-actions">
              <button
                type="button"
                className="nav-admin-btn"
                onClick={() => handleModalNav('modal-intranet')}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 1a5 5 0 00-5 5v3H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2v-9a2 2 0 00-2-2h-2V6a5 5 0 00-5-5zm3 8H9V6a3 3 0 016 0v3zm-3 4a2 2 0 011 3.73V19h-2v-2.27A2 2 0 0112 13z" />
                </svg>
                Intranet
              </button>

              <button
                type="button"
                className="nav-cta"
                onClick={() => handleModalNav('modal-denuncia')}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 4.5v15l-8.5-3.8H6a2 2 0 01-2-2v-3.4a2 2 0 012-2h4.5L19 4.5zM8.2 16.5l1.4 4.2h2.2l-1.3-4.2H8.2z" />
                </svg>
                Denunciar
              </button>
            </div>
          </div>
        </nav>
      </div>

      <div className="container hero-content">
        <div className="hero-text">
          <span className="hero-eyebrow">Amazonía Peruana · Conservación y Denuncia</span>

          <svg className="hero-sparks" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <path d="M18 3L21 13" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M6 12L15 18" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M4 25L14 25" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
          </svg>

          <h1 className="hero-title">
            ¡Protejamos la
            <span className="highlight">vida amazónica!</span>
          </h1>

          <p className="hero-subtitle">
            Cada animal importa. Conoce, protege y ayuda a conservar nuestra Amazonía.
          </p>

          <a href="#especies" className="hero-pill">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
            </svg>
            Cuidar la fauna es cuidar nuestro futuro
          </a>
        </div>

        <div className="hero-visual">
          <img src="/images/hero-amazon.jpg" alt="Jaguar y guacamayo rojo amazónicos en la selva" />
        </div>
      </div>

      <div className="hero-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
          <path
            d="M0,46 C220,92 430,8 710,48 C980,86 1220,18 1440,54 L1440,90 L0,90 Z"
            fill="#f8f6ee"
          />
        </svg>
      </div>
    </header>
  );
}
