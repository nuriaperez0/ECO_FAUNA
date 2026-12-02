import { useState } from 'react';
import {
  ADMIN_CREDENTIALS,
  INCIDENT_TYPES,
  STATUS_OPTIONS,
  getStatusClass,
} from '../data/reports.js';

export function SpeciesModal({ species, onClose, onGoToReport }) {
  if (!species) return null;

  return (
    <div
      id={`ficha-${species.id}`}
      className="modal-backdrop open"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`title-${species.id}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button type="button" className="modal-close" aria-label="Cerrar ficha" onClick={onClose}>
          ✕
        </button>
        <span className="modal-tag">{species.tag}</span>
        <h3 id={`title-${species.id}`} className="modal-title">
          {species.title}
        </h3>
        <p className="modal-sci">{species.scientificName}</p>
        <img
          className={`modal-img ${species.imgPosition === 'top' ? 'img-focus-top' : ''}`}
          src={species.image}
          alt={species.alt}
        />
        <div className="modal-facts">
          <div className="fact-box">
            <strong>Hábitat</strong>
            {species.habitat}
          </div>
          <div className="fact-box">
            <strong>Rol Ecológico</strong>
            {species.role}
          </div>
        </div>
        <p className="modal-text">
          <strong>Principales amenazas:</strong> {species.threats}
        </p>
        <p className="modal-text">
          <strong>¿Cómo protegerlo?</strong> {species.protection}
        </p>
        <button type="button" className="btn-lime" onClick={onGoToReport}>
          {species.ctaLabel}
        </button>
      </div>
    </div>
  );
}

export function ReportModal({ isOpen, onClose, onSubmitReport }) {
  const [tipo, setTipo] = useState('');
  const [especie, setEspecie] = useState('');
  const [ubicacion, setUbicacion] = useState('');
  const [contacto, setContacto] = useState('');
  const [detalle, setDetalle] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!tipo.trim() || !especie.trim() || !ubicacion.trim() || !detalle.trim()) return;
    onSubmitReport({
      tipo: tipo.trim(),
      especie: especie.trim(),
      ubicacion: ubicacion.trim(),
      contacto: contacto.trim() || 'Anónimo',
      detalle: detalle.trim(),
    });
    setTipo('');
    setEspecie('');
    setUbicacion('');
    setContacto('');
    setDetalle('');
  };

  return (
    <div
      id="modal-denuncia"
      className="modal-backdrop open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="title-denuncia"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button
          type="button"
          className="modal-close"
          aria-label="Cerrar formulario"
          onClick={onClose}
        >
          ✕
        </button>
        <span className="modal-tag">Canal Ciudadano Confidencial</span>
        <h3 id="title-denuncia" className="modal-title">
          Denunciar Tráfico o Caza Ilegal
        </h3>
        <p className="modal-text">
          Tu reporte ayuda a rescatar animales silvestres y frenar redes de tráfico ilegal.
          Completa los datos del incidente:
        </p>

        <form id="report-form" className="report-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="tipo-incidente">Tipo de incidente</label>
            <select
              id="tipo-incidente"
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
              required
            >
              <option value="">Selecciona una opción...</option>
              {INCIDENT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="especie-afectada">Especie observada</label>
            <input
              id="especie-afectada"
              type="text"
              value={especie}
              onChange={(e) => setEspecie(e.target.value)}
              placeholder="Ej. Guacamayo rojo, jaguar, tortuga taricaya..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="ubicacion">Lugar o región amazónica (Perú)</label>
            <input
              id="ubicacion"
              type="text"
              value={ubicacion}
              onChange={(e) => setUbicacion(e.target.value)}
              placeholder="Ej. Mercado Belén (Iquitos), Puerto Maldonado, Pucallpa..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contacto-reportante">Contacto opcional (teléfono o correo)</label>
            <input
              id="contacto-reportante"
              type="text"
              value={contacto}
              onChange={(e) => setContacto(e.target.value)}
              placeholder="Opcional: anónimo o correo/teléfono de referencia"
            />
          </div>

          <div className="form-group">
            <label htmlFor="detalle">Descripción breve de los hechos</label>
            <textarea
              id="detalle"
              rows={3}
              value={detalle}
              onChange={(e) => setDetalle(e.target.value)}
              placeholder="Indica fecha aproximada, cantidad de ejemplares o referencias útiles..."
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-submit">
              Enviar Denuncia →
            </button>
            <button type="button" className="species-more" onClick={onClose}>
              Cancelar
            </button>
          </div>
        </form>

        <div className="emergency-note">
          <strong>Autoridades ambientales en el Perú:</strong> En situaciones urgentes, escribe
          también al WhatsApp de <strong>Alerta SERFOR (+51 947 588 269)</strong>, llama a la{' '}
          <strong>DIRMEAMB-PNP (964 809 122)</strong> o acude a la <strong>FEMA</strong> de tu
          jurisdicción.
        </div>
      </div>
    </div>
  );
}

export function ReportSuccessModal({ reportCode, onClose }) {
  if (!reportCode) return null;

  return (
    <div
      id="modal-denuncia-enviada"
      className="modal-backdrop open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="title-enviada"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button
          type="button"
          className="modal-close"
          aria-label="Cerrar confirmación"
          onClick={onClose}
        >
          ✕
        </button>
        <span className="modal-tag">Reporte Registrado</span>
        <h3 id="title-enviada" className="modal-title">
          ¡Gracias por proteger la fauna amazónica!
        </h3>
        <p className="modal-text">
          Tu denuncia ha sido registrada con el código <strong>{reportCode}</strong>. Gracias por
          ayudarnos a cuidar y defender la vida silvestre.
        </p>
        <p className="modal-text">
          Recuerda no enfrentarte directamente a traficantes o cazadores; prioriza tu seguridad y
          comparte evidencias con <strong>Alerta SERFOR (+51 947 588 269)</strong>.
        </p>
        <div className="form-actions">
          <button type="button" className="btn-lime" onClick={onClose}>
            Volver al inicio
          </button>
        </div>
      </div>
    </div>
  );
}

export function AboutModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      id="modal-nosotros"
      className="modal-backdrop open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="title-nosotros"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button
          type="button"
          className="modal-close"
          aria-label="Cerrar información"
          onClick={onClose}
        >
          ✕
        </button>
        <span className="modal-tag">Sobre la Plataforma</span>
        <h3 id="title-nosotros" className="modal-title">
          ¿Qué es EcoFauna?
        </h3>
        <p className="modal-text">
          <strong>EcoFauna</strong> es una plataforma educativa diseñada para combatir el tráfico
          ilegal y la caza de animales silvestres en la Amazonía.
        </p>
        <div className="modal-facts">
          <div className="fact-box">
            <strong>Educación</strong>
            Fichas claras sobre especies emblemáticas en riesgo y su papel en el bosque.
          </div>
          <div className="fact-box">
            <strong>Acción Ciudadana</strong>
            Guía práctica para denunciar el comercio ilegal y adoptar hábitos responsables.
          </div>
        </div>
        <p className="modal-text">
          La Amazonía alberga cerca del 10% de la biodiversidad conocida del planeta. Informar y
          actuar a tiempo es nuestra mejor herramienta para preservarla.
        </p>
        <a href="#especies" className="btn-lime" onClick={onClose}>
          Explorar especies →
        </a>
      </div>
    </div>
  );
}

export function IntranetModal({
  isOpen,
  onClose,
  isAuthenticated,
  onLoginSuccess,
  onLogout,
  reports,
  onUpdateStatus,
  onDeleteReport,
  onResetDemo,
  onNewReport,
}) {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todos');

  if (!isOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    if (user.trim() === ADMIN_CREDENTIALS.user && pass === ADMIN_CREDENTIALS.pass) {
      setLoginError(false);
      setUser('');
      setPass('');
      onLoginSuccess();
    } else {
      setLoginError(true);
    }
  };

  const handleFillDemo = () => {
    setUser(ADMIN_CREDENTIALS.user);
    setPass(ADMIN_CREDENTIALS.pass);
    setLoginError(false);
  };

  const query = search.toLowerCase().trim();
  const filteredReports = reports.filter((r) => {
    const matchesStatus = statusFilter === 'Todos' || r.estado === statusFilter;
    const haystack = [r.id, r.tipo, r.especie, r.ubicacion, r.detalle, r.contacto]
      .join(' ')
      .toLowerCase();
    return matchesStatus && (!query || haystack.includes(query));
  });

  const total = reports.length;
  const pendientes = reports.filter((r) => r.estado === 'Pendiente').length;
  const enProceso = reports.filter(
    (r) => r.estado === 'En revisión' || r.estado === 'Derivada a SERFOR/FEMA'
  ).length;
  const resueltas = reports.filter((r) => r.estado === 'Resuelta').length;

  return (
    <div
      id="modal-intranet"
      className="modal-backdrop open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="title-intranet"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card modal-card-wide">
        <button
          type="button"
          className="modal-close"
          aria-label="Cerrar Intranet"
          onClick={onClose}
        >
          ✕
        </button>
        <span className="modal-tag">Acceso Restringido · Intranet</span>
        <h3 id="title-intranet" className="modal-title">
          Intranet de Administración de Denuncias
        </h3>

        {!isAuthenticated ? (
          <section className="admin-login-box">
            <p className="modal-text">
              Ingresa con tus credenciales de administrador para revisar, filtrar y actualizar el
              estado de todas las denuncias ciudadanas recibidas en EcoFauna.
            </p>

            <div className="demo-credentials">
              <span>
                <strong>Usuario demo:</strong> <code>admin</code>
              </span>
              <span>
                <strong>Contraseña:</strong> <code>ecofauna2026</code>
              </span>
              <button type="button" className="species-more" onClick={handleFillDemo}>
                Autocompletar demo
              </button>
            </div>

            <form className="report-form" onSubmit={handleLogin}>
              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="admin-user">Usuario</label>
                  <input
                    id="admin-user"
                    type="text"
                    value={user}
                    onChange={(e) => setUser(e.target.value)}
                    placeholder="admin"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="admin-pass">Contraseña</label>
                  <input
                    id="admin-pass"
                    type="password"
                    value={pass}
                    onChange={(e) => setPass(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>
              {loginError && (
                <p className="login-error">
                  Usuario o contraseña incorrectos. Usa <strong>admin</strong> /{' '}
                  <strong>ecofauna2026</strong>.
                </p>
              )}
              <div className="form-actions">
                <button type="submit" className="btn-submit">
                  Ingresar a la Intranet →
                </button>
              </div>
            </form>
          </section>
        ) : (
          <section>
            <div className="admin-topbar">
              <p className="admin-welcome">
                Sesión activa como <strong>Administrador EcoFauna</strong>
              </p>
              <div className="admin-topbar-actions">
                <button type="button" className="btn-lime btn-sm" onClick={onNewReport}>
                  + Nueva denuncia
                </button>
                <button type="button" className="species-more" onClick={onResetDemo}>
                  Restablecer demo
                </button>
                <button type="button" className="species-more btn-logout" onClick={onLogout}>
                  Cerrar sesión
                </button>
              </div>
            </div>

            <div className="admin-kpis">
              <div className="kpi-card">
                <span className="kpi-label">Total Denuncias</span>
                <strong className="kpi-value">{total}</strong>
              </div>
              <div className="kpi-card kpi-pending">
                <span className="kpi-label">Pendientes</span>
                <strong className="kpi-value">{pendientes}</strong>
              </div>
              <div className="kpi-card kpi-review">
                <span className="kpi-label">En Revisión / Derivadas</span>
                <strong className="kpi-value">{enProceso}</strong>
              </div>
              <div className="kpi-card kpi-done">
                <span className="kpi-label">Resueltas</span>
                <strong className="kpi-value">{resueltas}</strong>
              </div>
            </div>

            <div className="admin-filters">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar por código, especie, lugar o detalle..."
              />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filtrar por estado"
              >
                <option value="Todos">Todos los estados</option>
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Código / Fecha</th>
                    <th>Tipo y Especie</th>
                    <th>Ubicación</th>
                    <th>Descripción y Contacto</th>
                    <th>Estado</th>
                    <th>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReports.map((report) => (
                    <tr key={report.id}>
                      <td data-label="Código / Fecha">
                        <strong className="report-code-tag">{report.id}</strong>
                        <small className="report-date">{report.fecha}</small>
                      </td>
                      <td data-label="Tipo y Especie">
                        <strong>{report.especie}</strong>
                        <small className="report-type">{report.tipo}</small>
                      </td>
                      <td data-label="Ubicación">{report.ubicacion}</td>
                      <td data-label="Descripción">
                        <p className="report-detail-text">{report.detalle}</p>
                        <small className="report-contact">
                          Contacto: {report.contacto || 'Anónimo'}
                        </small>
                      </td>
                      <td data-label="Estado">
                        <select
                          className={`status-select ${getStatusClass(report.estado)}`}
                          aria-label={`Cambiar estado de ${report.id}`}
                          value={report.estado}
                          onChange={(e) => onUpdateStatus(report.id, e.target.value)}
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td data-label="Acción">
                        <button
                          type="button"
                          className="btn-delete-row"
                          onClick={() => onDeleteReport(report.id)}
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredReports.length === 0 && (
                <p className="admin-empty">
                  No hay denuncias que coincidan con el filtro seleccionado.
                </p>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
