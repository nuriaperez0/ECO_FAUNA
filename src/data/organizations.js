export const STATE_ORGANIZATIONS = [
  {
    id: 'serfor',
    logoId: 'serfor',
    logoTitle: 'Logotipo SERFOR',
    badge: 'Entidad Estatal',
    name: 'SERFOR – Alerta SERFOR',
    description:
      'Servicio Nacional Forestal y de Fauna Silvestre. Recibe alertas por tráfico ilegal, caza furtiva, tenencia indebida o fauna silvestre herida.',
    contacts: [
      { label: 'WhatsApp (solo mensajes/fotos/GPS)', value: '+51 947 588 269' },
      { label: 'Correo', value: 'alerta@serfor.gob.pe', href: 'mailto:alerta@serfor.gob.pe' },
      {
        label: 'Web',
        value: 'appweb.serfor.gob.pe/alertaserfor',
        href: 'http://appweb.serfor.gob.pe/alertaserfor/',
        external: true,
      },
    ],
  },
  {
    id: 'sernanp',
    logoId: 'sernanp',
    logoTitle: 'Logotipo SERNANP',
    badge: 'Ministerio del Ambiente',
    name: 'SERNANP',
    description:
      'Servicio Nacional de Áreas Naturales Protegidas por el Estado. Gestiona parques, reservas y santuarios nacionales del Perú.',
    contacts: [
      { label: 'Teléfonos', value: '920 201 317 / (01) 717-7500' },
      {
        label: 'Correo',
        value: 'sernanpteatiende@sernanp.gob.pe',
        href: 'mailto:sernanpteatiende@sernanp.gob.pe',
      },
      { label: 'Sede', value: 'Calle Diecisiete N° 355, San Isidro, Lima' },
      { label: 'Web', value: 'gob.pe/sernanp', href: 'https://www.gob.pe/sernanp', external: true },
    ],
  },
  {
    id: 'fema',
    logoId: 'fema',
    logoTitle: 'Logotipo FEMA - Ministerio Público',
    badge: 'Ministerio Público',
    name: 'FEMA – Fiscalía Ambiental',
    description:
      'Fiscalías Especializadas en Materia Ambiental encargadas de investigar y sancionar delitos de tráfico de especies, tala y minería ilegal.',
    contacts: [
      { label: 'Central Lima', value: '(01) 208-5555' },
      {
        label: 'Correo',
        value: 'coordinacion-fema@mpfn.gob.pe',
        href: 'mailto:coordinacion-fema@mpfn.gob.pe',
      },
      { label: 'Atención', value: 'Sedes FEMA regionales y mesas de partes virtuales' },
    ],
  },
  {
    id: 'pnp',
    logoId: 'pnp',
    logoTitle: 'Logotipo DIRMEAMB - PNP',
    badge: 'Policía Nacional',
    name: 'DIRMEAMB – PNP',
    description:
      'Dirección de Medio Ambiente de la PNP. Ejecuta operativos de rescate e interdicción contra el comercio y caza ilegal de animales.',
    contacts: [
      { label: 'Teléfono / Central', value: '964 809 122' },
      {
        label: 'Correo',
        value: 'dirmeamb.ceopol@policia.gob.pe',
        href: 'mailto:dirmeamb.ceopol@policia.gob.pe',
      },
      { label: 'Sede Lima', value: 'Av. De las Artes Norte N° 210, San Borja' },
    ],
  },
];

export const NGO_ORGANIZATIONS = [
  {
    id: 'wwf',
    logoId: 'wwf',
    logoTitle: 'Logotipo WWF Perú',
    badge: 'Conservación',
    name: 'WWF Perú',
    description:
      'Impulsa programas de conservación de bosques amazónicos, protección de especies emblemáticas y lucha contra el tráfico ilegal de fauna silvestre.',
    contacts: [
      { label: 'Teléfono', value: '+51 (1) 440-5550' },
      { label: 'Correo', value: 'recepcion@wwfperu.org', href: 'mailto:recepcion@wwfperu.org' },
      { label: 'Sede', value: 'Calle Trinidad Morán 853, Lince, Lima (Madre de Dios y Ucayali)' },
      { label: 'Web', value: 'wwf.org.pe', href: 'https://www.wwf.org.pe', external: true },
    ],
  },
  {
    id: 'acca',
    logoId: 'acca',
    logoTitle: 'Logotipo Conservación Amazónica ACCA',
    badge: 'Amazonía Peruana',
    name: 'Conservación Amazónica – ACCA',
    description:
      'Protege los Andes amazónicos mediante estaciones biológicas, monitoreo satelital, investigación científica y apoyo a áreas de conservación.',
    contacts: [
      { label: 'Teléfonos', value: 'Lima +51 984 108 132 · Cusco +51 984 108 118' },
      { label: 'Madre de Dios', value: '+51 982 701 069' },
      {
        label: 'Correo',
        value: 'info@conservacionamazonica.org',
        href: 'mailto:info@conservacionamazonica.org',
      },
      { label: 'Web', value: 'acca.org.pe', href: 'https://acca.org.pe', external: true },
    ],
  },
  {
    id: 'spda',
    logoId: 'spda',
    logoTitle: 'Logotipo SPDA',
    badge: 'Derecho Ambiental',
    name: 'SPDA',
    description:
      'Sociedad Peruana de Derecho Ambiental. Brinda asesoría legal, defensa de ecosistemas, políticas públicas y respaldo a defensores ambientales.',
    contacts: [
      { label: 'Teléfono', value: '+51 (1) 612-4700' },
      { label: 'Correo', value: 'info@spda.org.pe', href: 'mailto:info@spda.org.pe' },
      { label: 'Sede', value: 'Av. Prolongación Arenales 437, San Isidro, Lima' },
      { label: 'Web', value: 'spda.org.pe', href: 'https://spda.org.pe', external: true },
    ],
  },
];
