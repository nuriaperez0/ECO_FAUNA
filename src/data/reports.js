export const STORAGE_KEY = 'ecofauna_denuncias_v1';
export const SESSION_KEY = 'ecofauna_admin_auth';

export const ADMIN_CREDENTIALS = {
  user: 'admin',
  pass: 'ecofauna2026',
};

export const STATUS_OPTIONS = [
  'Pendiente',
  'En revisión',
  'Derivada a SERFOR/FEMA',
  'Resuelta',
];

export const INCIDENT_TYPES = [
  'Venta o tráfico ilegal de animales',
  'Caza furtiva',
  'Tenencia ilegal como mascota',
  'Destrucción o quema de hábitat',
];

export const DEFAULT_REPORTS = [
  {
    id: 'DEN-001',
    fecha: '2026-11-22 10:15',
    tipo: 'Venta o tráfico ilegal de animales',
    especie: 'Guacamayo rojo (Ara macao)',
    ubicacion: 'Mercado Belén, Iquitos (Loreto)',
    contacto: 'Anónimo',
    detalle: 'Se observaron dos pichones de guacamayo en jaulas ocultas cerca al embarcadero.',
    estado: 'Derivada a SERFOR/FEMA',
  },
  {
    id: 'DEN-002',
    fecha: '2026-11-23 16:40',
    tipo: 'Tenencia ilegal como mascota',
    especie: 'Perezoso de tres dedos',
    ubicacion: 'Puerto Maldonado (Madre de Dios)',
    contacto: 'ciudadano.mdd@ejemplo.pe',
    detalle: 'Uso de ejemplar silvestre en vía pública para fotografías turísticas.',
    estado: 'En revisión',
  },
  {
    id: 'DEN-003',
    fecha: '2026-11-24 09:05',
    tipo: 'Caza furtiva',
    especie: 'Jaguar (Panthera onca)',
    ubicacion: 'Zona de amortiguamiento, Pucallpa (Ucayali)',
    contacto: '984 000 112',
    detalle: 'Reporte de comercio clandestino de colmillos y piel en redes locales.',
    estado: 'Pendiente',
  },
  {
    id: 'DEN-004',
    fecha: '2026-11-25 14:22',
    tipo: 'Destrucción o quema de hábitat',
    especie: 'Delfín rosado (Inia geoffrensis)',
    ubicacion: 'Río Marañón, Nauta (Loreto)',
    contacto: 'vigilancia.rio@ejemplo.pe',
    detalle: 'Vertimiento de combustible y pesca ilegal con redes en zona de avistamiento.',
    estado: 'Resuelta',
  },
];

export function loadReports() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_REPORTS));
      return [...DEFAULT_REPORTS];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...DEFAULT_REPORTS];
  } catch {
    return [...DEFAULT_REPORTS];
  }
}

export function saveReports(reports) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
  } catch {
    // Fallback silencioso si el almacenamiento está restringido
  }
}

export function formatNow() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function generateNextCode(reports) {
  let maxNum = 0;
  reports.forEach((r) => {
    const match = /^DEN-(\d+)$/.exec(r.id || '');
    if (match) {
      const num = parseInt(match[1], 10);
      if (num > maxNum) maxNum = num;
    }
  });
  return `DEN-${String(maxNum + 1).padStart(3, '0')}`;
}

export function getStatusClass(status) {
  if (status === 'Pendiente') return 'status-pending';
  if (status === 'En revisión') return 'status-review';
  if (status === 'Derivada a SERFOR/FEMA') return 'status-derived';
  return 'status-resolved';
}
