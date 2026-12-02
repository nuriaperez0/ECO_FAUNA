export default function Footer({ onOpenIntranet }) {
  return (
    <footer className="footer-banner">
      <div className="footer-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 50" preserveAspectRatio="none">
          <path d="M0,0 L1440,0 L1440,26 C1220,48 980,6 700,28 C440,48 210,12 0,32 Z" fill="#dff5fe" />
        </svg>
      </div>

      <svg className="footer-leaf-left" viewBox="0 0 120 100" fill="none" aria-hidden="true">
        <path d="M12 96C10 62 28 32 56 16C48 48 34 74 12 96Z" fill="#4f992d" />
        <path d="M12 96C34 78 58 72 86 76C62 60 34 64 12 96Z" fill="#6dc433" />
      </svg>

      <svg className="footer-leaf-right" viewBox="0 0 120 100" fill="none" aria-hidden="true">
        <path d="M108 96C110 62 92 32 64 16C72 48 86 74 108 96Z" fill="#4f992d" />
        <path d="M108 96C86 78 62 72 34 76C58 60 86 64 108 96Z" fill="#6dc433" />
      </svg>

      <div className="container">
        <div className="footer-inner">
          <div className="footer-message">
            <svg className="footer-sparks" viewBox="0 0 30 40" fill="none" aria-hidden="true">
              <path d="M8 8L20 14" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M4 21L19 21" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M8 33L20 27" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
            </svg>
            <p className="footer-headline">
              ¡La Amazonía <span>nos necesita!</span>
            </p>
            <p className="footer-sub">Pequeñas acciones pueden salvar grandes vidas.</p>
          </div>

          <a href="#inicio" className="footer-brand-pill" aria-label="Volver arriba - EcoFauna">
            <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="20" cy="20" r="18" fill="#1e88e5" />
              <path
                d="M11 10c4-3 9-2 11 1 1 2-2 5-4 7-2 2 1 5 5 7 3 2 5 7 2 11-4 1-7-2-8-6-1-4-6-6-8-10-1-4 0-8 2-10z"
                fill="#7ce02c"
              />
            </svg>
            <span>ECOFAUNA</span>
          </a>
        </div>

        <div className="footer-meta">
          <span>
            © 2026 EcoFauna. Todos los derechos reservados — <strong>Nuria Perez</strong> y{' '}
            <strong>Sirleyde Lajara</strong>.
          </span>
          <span>
            Plataforma educativa contra el tráfico ilegal de fauna silvestre ·{' '}
            <button type="button" className="footer-admin-link" onClick={onOpenIntranet}>
              Intranet Administrador
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}
