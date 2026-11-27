// Archivo centralizado de datos para CETPRO PJG.
// Puedes editar cursos, actividades, fechas e información de contacto aquí.

export const CETPRO_INFO = {
  nombre: 'CETPRO PJG',
  nombreCompleto: 'Centro de Educación Técnico-Productiva PJG',
  lema: 'Formación práctica, certificación oficial y oportunidades reales de empleo y emprendimiento.',
  direccion: 'Av. Principal 450, Cercado',
  ciudad: 'Perú',
  telefono: '(01) 480-2510',
  whatsapp: '987 654 321',
  correo: 'informes@cetpropjg.edu.pe',
  horarioAtencion: 'Lunes a Viernes de 8:00 a.m. a 7:00 p.m. | Sábados de 8:30 a.m. a 1:00 p.m.',
};

export const ENROLLMENT_STATUS = {
  activas: true, // Cambia a false cuando las inscripciones estén cerradas
  periodo: 'Periodo Académico 2026 - II',
  fechaInicioClases: '14 de diciembre de 2026',
  fechaCierreInscripciones: '11 de diciembre de 2026',
  mensajeActivo: '¡Inscripciones abiertas! Asegura tu vacante en nuestros módulos técnicos.',
  mensajeCerrado: 'Inscripciones temporalmente cerradas. Déjanos tus datos para la próxima convocatoria.',
  requisitos: [
    'Copia simple de DNI o carné de extranjería.',
    'Ser mayor de 14 años (según normativa técnico-productiva).',
    'Ficha de matrícula completada (en línea o presencial).',
    '1 fotografía tamaño carné actualizada.',
  ],
  turnos: ['Mañana (8:30 a.m. - 12:30 p.m.)', 'Tarde (2:00 p.m. - 6:00 p.m.)', 'Noche (6:30 p.m. - 9:30 p.m.)'],
};

export const CURSOS = [
  {
    id: 'computacion-ofimatica',
    titulo: 'Computación e Informática / Ofimática Profesional',
    categoria: 'Tecnología e Informática',
    estado: 'abierta', // 'abierta' | 'ultimos_cupos' | 'proximo'
    duracion: '300 horas (3 meses)',
    turno: 'Mañana y Noche',
    certificacion: 'Certificado Modular Oficial',
    descripcion:
      'Domina herramientas de oficina, hojas de cálculo avanzadas, presentaciones ejecutivas y gestión digital en la nube.',
    modulos: [
      'Gestión de sistemas operativos y herramientas en la nube',
      'Procesador de textos profesional y correspondencia',
      'Excel intermedio y avanzado para negocios',
      'Diseño de presentaciones y productividad digital',
    ],
    vacantes: 14,
  },
  {
    id: 'diseno-grafico-digital',
    titulo: 'Diseño Gráfico Digital y Redes Sociales',
    categoria: 'Tecnología e Informática',
    estado: 'ultimos_cupos',
    duracion: '350 horas (4 meses)',
    turno: 'Tarde y Noche',
    certificacion: 'Certificado Modular Oficial',
    descripcion:
      'Crea piezas visuales de alto impacto, identidad de marca y contenido publicitario para emprendimientos y empresas.',
    modulos: [
      'Fundamentos del diseño, color y tipografía',
      'Edición fotográfica y fotomontaje digital',
      'Ilustración vectorial y creación de logotipos',
      'Piezas publicitarias para redes sociales',
    ],
    vacantes: 4,
  },
  {
    id: 'confeccion-textil',
    titulo: 'Patronaje y Confección de Prendas de Vestir',
    categoria: 'Industria y Confección',
    estado: 'abierta',
    duracion: '400 horas (4 meses)',
    turno: 'Mañana y Tarde',
    certificacion: 'Certificado Modular Oficial',
    descripcion:
      'Aprende manejo de máquinas industriales, trazado de patrones, corte y confección de prendas deportivas y casuales.',
    modulos: [
      'Operatividad de máquina recta, remalladora y recubridora',
      'Toma de medidas y patronaje básico',
      'Corte y ensamblaje de polos, buzos y camisas',
      'Control de calidad y acabados textiles',
    ],
    vacantes: 10,
  },
  {
    id: 'estetica-cosmetologia',
    titulo: 'Estética Personal, Peinados y Maquillaje',
    categoria: 'Estética y Diseño',
    estado: 'abierta',
    duracion: '320 horas (3.5 meses)',
    turno: 'Mañana y Tarde',
    certificacion: 'Certificado Modular Oficial',
    descripcion:
      'Capacitación práctica en cuidado capilar, colorimetría básica, peinados sociales y técnicas actuales de maquillaje.',
    modulos: [
      'Bioseguridad e higiene en salón de belleza',
      'Técnicas de corte, cepillado y peinados',
      'Colorimetría básica y tratamientos capilares',
      'Maquillaje social y asesoría de imagen',
    ],
    vacantes: 12,
  },
  {
    id: 'panaderia-pasteleria',
    titulo: 'Panadería, Pastelería y Emprendimiento',
    categoria: 'Gastronomía y Servicios',
    estado: 'ultimos_cupos',
    duracion: '360 horas (4 meses)',
    turno: 'Mañana',
    certificacion: 'Certificado Modular Oficial',
    descripcion:
      'Elabora panes artesanales, masas hojaldradas, tortas comerciales y postres con enfoque en costos y negocio propio.',
    modulos: [
      'Buenas prácticas de manufactura e higiene alimentaria',
      'Panificación comercial y panes especiales',
      'Pastelería básica, bizcochos y rellenos',
      'Decoración de tortas y cálculo de costos',
    ],
    vacantes: 3,
  },
  {
    id: 'soporte-redes',
    titulo: 'Ensamblaje, Soporte Técnico y Redes',
    categoria: 'Tecnología e Informática',
    estado: 'proximo',
    duracion: '320 horas (3.5 meses)',
    turno: 'Noche',
    certificacion: 'Certificado Modular Oficial',
    descripcion:
      'Diagnóstico, mantenimiento preventivo y correctivo de computadoras, instalación de sistemas y cableado estructurado.',
    modulos: [
      'Arquitectura y ensamblaje de PCs',
      'Instalación y configuración de sistemas operativos',
      'Mantenimiento preventivo y recuperación de datos',
      'Redes LAN, configuración de routers y Wi-Fi',
    ],
    vacantes: 20,
  },
];

export const ACTIVIDADES = [
  {
    id: 'feria-emprendimiento-2026',
    titulo: 'Expo Feria Productiva CETPRO PJG 2026',
    tipo: 'Ferias y Exposiciones',
    fecha: '05 de diciembre de 2026',
    hora: '9:00 a.m. - 3:00 p.m.',
    lugar: 'Patio Central del CETPRO PJG',
    destacado: true,
    descripcion:
      'Nuestros estudiantes de Confección, Pastelería, Estética y Diseño Gráfico presentan sus proyectos finales y productos al público y empresarios locales.',
    impacto: 'Más de 25 stands productivos y entrada libre para toda la comunidad.',
  },
  {
    id: 'campana-corte-solidario',
    titulo: 'Jornada de Proyección Social: Belleza y Servicio Comunitario',
    tipo: 'Proyección Social',
    fecha: '21 de noviembre de 2026',
    hora: '9:30 a.m. - 1:30 p.m.',
    lugar: 'Plaza Vecinal del Distrito',
    destacado: false,
    descripcion:
      'Estudiantes y docentes de Estética Personal brindaron cortes de cabello y asesoría gratuita a vecinos, adultos mayores y niños de la localidad.',
    impacto: 'Más de 120 vecinos atendidos con el apoyo de 18 estudiantes practicantes.',
  },
  {
    id: 'taller-ia-productividad',
    titulo: 'Taller Práctico: Herramientas Digitales para Emprendedores',
    tipo: 'Talleres y Charlas',
    fecha: '28 de noviembre de 2026',
    hora: '4:00 p.m. - 6:30 p.m.',
    lugar: 'Laboratorio de Cómputo 1',
    destacado: false,
    descripcion:
      'Sesión abierta orientada a egresados y público interesado en usar catálogos digitales, hojas de cálculo y redes sociales para impulsar sus ventas.',
    impacto: 'Certificado de participación gratuito para asistentes inscritos.',
  },
  {
    id: 'ceremonia-egresados',
    titulo: 'Ceremonia de Certificación Modular 2026 - I',
    tipo: 'Ceremonias',
    fecha: '18 de octubre de 2026',
    hora: '11:00 a.m.',
    lugar: 'Auditorio Institucional CETPRO PJG',
    destacado: false,
    descripcion:
      'Reconocimiento oficial a los egresados que culminaron satisfactoriamente sus módulos ocupacionales y prácticas preprofesionales.',
    impacto: '84 nuevos técnicos certificados listos para el mercado laboral.',
  },
];

