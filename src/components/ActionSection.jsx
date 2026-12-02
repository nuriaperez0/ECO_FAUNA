const HELP_TIPS = [
  'No compres animales silvestres.',
  'No destruyas sus hábitats.',
  'No apoyes la caza ilegal.',
  'Comparte información sobre su protección.',
  'Evita pagar por fotos manipulando fauna.',
  'No arrojes plásticos ni residuos a los ríos.',
  'Apoya el ecoturismo responsable local.',
  'Consume productos libres de deforestación.',
];

export default function ActionSection({ onOpenReport }) {
  return (
    <section id="proteger" className="action-section">
      <div className="container">
        <div className="action-grid">
          {/* Caja Izquierda: Denuncia el Tráfico de Fauna */}
          <article id="denunciar" className="report-card">
            <h2 className="card-heading">
              <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <path
                  d="M22 5.5v17l-10-4.2H6.5a2 2 0 01-2-2v-4.6a2 2 0 012-2H12L22 5.5z"
                  fill="#87db26"
                />
                <path d="M9.5 18.5l1.6 5h2.7l-1.5-5" fill="#ffffff" />
                <path
                  d="M24.5 10.5l2-1.2M25 14h2.2M24.5 17.5l2 1.2"
                  stroke="#87db26"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              Denuncia el Tráfico de Fauna
            </h2>

            <div className="report-body">
              <div>
                <p className="report-text">
                  Si presencias un caso de comercio ilegal, tenencia indebida o caza furtiva,
                  contacta a las autoridades ambientales.
                </p>
                <button type="button" className="btn-lime" onClick={onOpenReport}>
                  Denunciar Aquí →
                </button>
              </div>

              <div className="report-illustration" aria-hidden="true">
                <svg viewBox="0 0 220 190" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <radialGradient id="shieldAura" cx="50%" cy="46%" r="50%">
                      <stop offset="0%" stopColor="#87db26" stopOpacity="0.42" />
                      <stop offset="100%" stopColor="#87db26" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="shieldBody" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#9be73f" />
                      <stop offset="55%" stopColor="#6fc216" />
                      <stop offset="100%" stopColor="#2e7d22" />
                    </linearGradient>
                    <linearGradient id="handGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="100%" stopColor="#c9ecc2" />
                    </linearGradient>
                  </defs>

                  <circle cx="110" cy="84" r="76" fill="url(#shieldAura)" />
                  <circle
                    cx="110"
                    cy="84"
                    r="62"
                    stroke="#87db26"
                    strokeWidth="1.6"
                    strokeDasharray="6 6"
                    opacity="0.55"
                  />
                  <circle
                    cx="110"
                    cy="84"
                    r="74"
                    stroke="#ffffff"
                    strokeWidth="1.2"
                    strokeDasharray="3 9"
                    opacity="0.3"
                  />

                  <path d="M46 116C25 96 18 68 32 45C48 64 56 88 58 112Z" fill="#2c7a36" opacity="0.9" />
                  <path d="M174 116C195 96 202 68 188 45C172 64 164 88 162 112Z" fill="#2c7a36" opacity="0.9" />
                  <path d="M56 126C35 120 22 104 20 84C38 90 50 105 60 122Z" fill="#5cb832" opacity="0.8" />
                  <path d="M164 126C185 120 198 104 200 84C182 90 170 105 160 122Z" fill="#5cb832" opacity="0.8" />

                  <path
                    d="M110 22L154 38V77C154 108 135 131 110 143C85 131 66 108 66 77V38L110 22Z"
                    fill="url(#shieldBody)"
                    stroke="#ffffff"
                    strokeWidth="3"
                  />
                  <path
                    d="M110 31L145 44V76C145 102 130 121 110 132C90 121 75 102 75 76V44L110 31Z"
                    fill="#0f3e1d"
                    opacity="0.92"
                  />

                  <ellipse cx="91" cy="67" rx="5" ry="7" transform="rotate(-15 91 67)" fill="#9be73f" />
                  <ellipse cx="104" cy="60" rx="5" ry="7.4" transform="rotate(-4 104 60)" fill="#9be73f" />
                  <ellipse cx="118" cy="61" rx="5" ry="7.4" transform="rotate(8 118 61)" fill="#9be73f" />
                  <ellipse cx="130" cy="69" rx="4.6" ry="6.6" transform="rotate(24 130 69)" fill="#9be73f" />
                  <path
                    d="M93 90C93 81 101 75 110 75C119 75 127 81 127 90C127 97 122 102 117 102C114 102 112 100 110 100C108 100 106 102 103 102C98 102 93 97 93 90Z"
                    fill="#9be73f"
                  />

                  <circle cx="154" cy="38" r="14" fill="#f7c948" stroke="#0d3518" strokeWidth="2.5" />
                  <path d="M154 30V39M154 43V45" stroke="#0d3518" strokeWidth="3" strokeLinecap="round" />

                  <path
                    d="M40 94C36 113 42 135 58 148C71 159 88 164 103 166L107 153C92 150 78 144 68 134C59 125 56 112 58 98C53 91 45 90 40 94Z"
                    fill="url(#handGrad)"
                    stroke="#0c3418"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path d="M63 114C66 126 75 137 92 144" stroke="#18592b" strokeWidth="2.6" strokeLinecap="round" />

                  <path
                    d="M180 94C184 113 178 135 162 148C149 159 132 164 117 166L113 153C128 150 142 144 152 134C161 125 164 112 162 98C167 91 175 90 180 94Z"
                    fill="url(#handGrad)"
                    stroke="#0c3418"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path d="M157 114C154 126 145 137 128 144" stroke="#18592b" strokeWidth="2.6" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            <svg className="decor-leaves-bottom" viewBox="0 0 120 60" fill="none" aria-hidden="true">
              <path d="M60 58C45 45 25 40 10 46C22 30 44 28 60 58Z" fill="#5da636" />
              <path d="M60 58C55 34 62 16 78 6C79 25 74 44 60 58Z" fill="#87db26" />
              <path d="M60 58C78 44 96 42 114 48C100 32 79 31 60 58Z" fill="#468524" />
            </svg>
          </article>

          {/* Caja Derecha: ¿Cómo Podemos Ayudar? */}
          <article className="help-card">
            <h2 className="card-heading">
              <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <path
                  d="M14 4a7 7 0 00-4.2 12.6c.7.6 1.2 1.4 1.3 2.4h5.8c.1-1 .6-1.8 1.3-2.4A7 7 0 0014 4z"
                  fill="#3a8f29"
                />
                <rect x="11" y="20.5" width="6" height="2" rx="1" fill="#113d1e" />
                <rect x="12" y="23.5" width="4" height="2" rx="1" fill="#113d1e" />
                <path
                  d="M14 1v2M5 6l1.5 1.5M23 6l-1.5 1.5M3 13h2M23 13h2"
                  stroke="#3a8f29"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              ¿Cómo Podemos Ayudar?
            </h2>

            <div className="help-body">
              <ul className="help-list">
                {HELP_TIPS.map((tip) => (
                  <li key={tip}>
                    <svg className="help-check" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm-1.2 14.2L6.6 12l1.4-1.4 2.8 2.8 5.6-5.6 1.4 1.4-7 7z" />
                    </svg>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>

              <div className="globe-illustration" aria-hidden="true">
                <svg viewBox="0 0 220 190" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <radialGradient id="oceanShade" cx="35%" cy="30%" r="72%">
                      <stop offset="0%" stopColor="#76d1ff" />
                      <stop offset="55%" stopColor="#1e88e5" />
                      <stop offset="100%" stopColor="#0b4b8a" />
                    </radialGradient>
                    <linearGradient id="amazonLand" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8ce02c" />
                      <stop offset="100%" stopColor="#379325" />
                    </linearGradient>
                  </defs>

                  <circle cx="110" cy="95" r="72" fill="#8ce02c" opacity="0.16" />
                  <ellipse
                    cx="110"
                    cy="95"
                    rx="92"
                    ry="42"
                    transform="rotate(-18 110 95)"
                    stroke="#1c5e2e"
                    strokeWidth="2"
                    strokeDasharray="6 5"
                    opacity="0.55"
                  />

                  <circle cx="110" cy="95" r="56" fill="url(#oceanShade)" stroke="#ffffff" strokeWidth="3" />

                  <path
                    d="M72 52C82 43 99 40 110 47C116 51 112 61 105 67C98 73 91 74 93 82C94 87 100 90 102 95C96 97 89 96 85 91C80 85 69 81 67 72C65 64 67 57 72 52Z"
                    fill="url(#amazonLand)"
                  />
                  <path
                    d="M108 93C119 88 135 94 142 105C149 116 145 131 136 142C129 151 122 156 116 155C111 154 110 142 108 132C106 121 99 112 101 102C102 97 104 95 108 93Z"
                    fill="url(#amazonLand)"
                  />

                  <path d="M106 107C114 103 124 109 135 106" stroke="#8ce6ff" strokeWidth="3" strokeLinecap="round" />

                  <rect x="64" y="65" width="22" height="7" rx="3.5" fill="#ffffff" opacity="0.72" />
                  <rect x="122" y="76" width="26" height="7" rx="3.5" fill="#ffffff" opacity="0.65" />

                  <circle cx="34" cy="116" r="14" fill="#144823" stroke="#ffffff" strokeWidth="2" />
                  <path d="M39 110C32 112 29 117 29 122C34 122 39 118 39 110Z" fill="#8ce02c" />

                  <circle cx="186" cy="72" r="14" fill="#144823" stroke="#ffffff" strokeWidth="2" />
                  <path d="M186 64C186 64 180 71 180 75A6 6 0 00192 75C192 71 186 64 186 64Z" fill="#5ec2ff" />

                  <circle cx="154" cy="36" r="12" fill="#8ce02c" stroke="#144823" strokeWidth="2" />
                  <path d="M154 41L149 36A3.2 3.2 0 01154 32A3.2 3.2 0 01159 36L154 41Z" fill="#144823" />

                  <path d="M70 156C56 146 42 146 32 154C44 162 58 164 70 156Z" fill="#2e7d22" />
                  <path d="M150 156C164 146 178 146 188 154C176 162 162 164 150 156Z" fill="#2e7d22" />
                </svg>
              </div>
            </div>

            <svg className="decor-leaves-bottom" viewBox="0 0 120 60" fill="none" aria-hidden="true">
              <path d="M72 58C56 46 38 42 22 48C34 32 54 30 72 58Z" fill="#5aa833" />
              <path d="M72 58C68 35 76 18 92 8C92 27 86 44 72 58Z" fill="#3d8724" />
              <path d="M72 58C90 46 104 44 118 50C106 34 88 34 72 58Z" fill="#77c92a" />
            </svg>
          </article>
        </div>
      </div>
    </section>
  );
}
