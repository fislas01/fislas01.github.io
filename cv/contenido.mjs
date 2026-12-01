// Contenido del CV en español e inglés. Solo datos verificados.
// Para regenerar los PDF: node cv/generar.mjs  (requiere Playwright)

export const cv = {
  es: {
    archivo: 'Franco-Islas-CV-ES.pdf',
    titulo: 'Learning & Development · Diseño Instruccional · Learning Analytics',
    ubicacion: 'Buenos Aires, Argentina',
    disponibilidad: 'Remoto, híbrido o presencial · Disponible para relocalizarme',
    secciones: { perfil: 'Perfil', experiencia: 'Experiencia', formacion: 'Formación', complementaria: 'Formación complementaria', herramientas: 'Herramientas', idiomas: 'Idiomas' },
    perfil:
      'Profesional de Learning & Development con 7 años en capacitación corporativa en contact center, entidades empresarias y retail. Diseño experiencias de aprendizaje a partir de situaciones reales del puesto y mido su impacto. Combino pedagogía, tecnología educativa, automatización de procesos y análisis de datos. Licenciado en Gestión Educativa, con la Maestría en Educación (UNSAM) en curso.',
    experiencia: [
      {
        cargo: 'Analista de Capacitación y Desarrollo',
        org: 'Grupo Cetrogar · Retail de tecnología y electrodomésticos',
        periodo: 'Jun 2025 – hoy',
        items: [
          'Diseño y desarrollo cursos e-learning en Articulate Rise 360 para vendedores, cajeros, personal de depósito y gerentes de sucursal.',
          'Administro la plataforma de aprendizaje corporativa: carga de contenidos, seguimiento de avance y completitud, y reportes para Recursos Humanos.',
          'Diseñé y desarrollé con Lovable un circuito digital de solicitud de cursos e-learning: formulario de 6 pasos que releva la situación y el comportamiento esperado, ficha de diseño en dos partes y seguimiento en 8 estados (prototipo en validación).',
          'Diseño un portal para que más de 15 marcas proveedoras soliciten unas 75 capacitaciones y visitas por mes, con sucursales validadas y turnos que evitan superposiciones (prototipo).',
          'Colaboro en el programa de bienvenida de nuevos colaboradores y soy nexo con proveedores externos de capacitación.',
        ],
      },
      {
        cargo: 'Analista Ssr. de Capacitación',
        org: 'Cámara Argentina de Comercio y Servicios',
        periodo: 'Ago 2023 – Jun 2025',
        items: [
          'Participé en la conducción de la migración del LMS a Moodle para más de 10.000 usuarios de todo el país: relevamiento de proveedores, análisis de encuestas, diseño visual, cronograma, pruebas y lanzamiento. El NPS pasó de 79 a 86 en los primeros 5 meses.',
          'Diseñé materiales e-learning y multimedia: guiones para videos, manuales y presentaciones interactivas.',
          'Planifiqué la logística y la difusión de la oferta formativa de desarrollo profesional.',
        ],
      },
      {
        cargo: 'Entrenador, área de Capacitación',
        org: 'Eficasia Argentina · Contact center',
        periodo: 'Oct 2019 – Ago 2023',
        items: [
          'Creé e implementé el Programa de Formación de Líderes (9 meses, 2020–2021) para 17 supervisores, team leaders y coordinadores: 15 lo completaron, con 92% de valoración general.',
          'Dicté inducción y onboarding corporativo, presencial y virtual, para nuevos ingresos.',
          'Administré el LMS interno y produje contenidos e-learning con Genially, Canva e iSpring; brindé feedback y coaching a operadores.',
        ],
      },
      {
        cargo: 'Operador telefónico',
        org: 'Eficasia Argentina · Contact center',
        periodo: 'Ene 2018 – Oct 2019',
        items: ['Atención a clientes en operación. Promovido al área de Capacitación en 2019.'],
      },
    ],
    formacion: [
      ['Maestría en Educación, orientación Política y Administración', 'Universidad Nacional de San Martín (UNSAM)', 'En curso'],
      ['Licenciatura en Gestión Educativa · Promedio 9,12', 'Instituto Universitario ESEADE', '2025'],
      ['Tramo de Formación Pedagógica (800 h) · Promedio 9,71', 'Universidad FASTA', '2025'],
      ['Experto Universitario en Capacitación Corporativa (240 h)', 'UTN – Facultad Regional Buenos Aires', '2024'],
      ['Técnico Superior en Relaciones Laborales', 'Teclab Instituto Técnico Superior', '2023'],
    ],
    complementaria: 'Formación de Formadores: Train the Trainers (Capacitarte, 2022) · Capacitación y Desarrollo Organizacional (Capacitarte, 2022) · Metodologías Ágiles (Universidad Blas Pascal, 2021)',
    herramientas: [
      ['Autoría e-learning', 'Articulate Rise 360, iSpring Suite, Genially, Canva, SCORM; HTML, CSS y JavaScript para componentes a medida'],
      ['Plataformas', 'Moodle, Canvas LMS, Salesforce'],
      ['Automatización', 'Power Automate, Copilot Studio, SharePoint, Microsoft Forms, Airtable, Lovable'],
      ['IA generativa', 'FLUX (imágenes), HeyGen (video con avatares), producción de guiones y contenidos'],
      ['Gestión', 'Kanban, Scrumban, relevamiento de necesidades, fichas de especificación de cursos'],
    ],
    idiomas: 'Español: nativo · Inglés: intermedio',
  },

  en: {
    archivo: 'Franco-Islas-CV-EN.pdf',
    titulo: 'Learning & Development · Instructional Design · Learning Analytics',
    ubicacion: 'Buenos Aires, Argentina',
    disponibilidad: 'Remote, hybrid or on-site · Open to relocation',
    secciones: { perfil: 'Profile', experiencia: 'Experience', formacion: 'Education', complementaria: 'Additional training', herramientas: 'Tools', idiomas: 'Languages' },
    perfil:
      'Learning & Development professional with 7 years in corporate training across contact centers, business associations and retail. I design learning experiences around real on-the-job situations and measure their impact, combining pedagogy, learning technology, process automation and data analysis. BA in Educational Management; MA in Education (UNSAM) in progress.',
    experiencia: [
      {
        cargo: 'Training & Development Analyst',
        org: 'Grupo Cetrogar · Consumer electronics retail',
        periodo: 'Jun 2025 – present',
        items: [
          'Design and build e-learning courses in Articulate Rise 360 for sales staff, cashiers, warehouse staff and store managers.',
          'Manage the corporate learning platform: content uploads, progress and completion tracking, and reporting for HR.',
          'Designed and built, with Lovable, a digital workflow for e-learning course requests: a 6-step form that captures the problem and the expected behavior, a two-part design brief and 8-status tracking (prototype in validation).',
          'Designing a portal for 15+ supplier brands to request around 75 trainings and store visits per month, with validated store data and time slots that prevent overlaps (prototype).',
          'Support the new-hire onboarding program and act as the link with external training providers.',
        ],
      },
      {
        cargo: 'Training Analyst (Semi-Senior)',
        org: 'Cámara Argentina de Comercio y Servicios (national business association)',
        periodo: 'Aug 2023 – Jun 2025',
        items: [
          'Part of the leadership of an LMS migration to Moodle for 10,000+ users nationwide: vendor research, survey analysis, visual design, timeline, testing and launch. NPS rose from 79 to 86 in the first 5 months.',
          'Designed e-learning and multimedia materials: video scripts, manuals and interactive presentations.',
          'Planned logistics and outreach for the professional development course offering.',
        ],
      },
      {
        cargo: 'Trainer, Training team',
        org: 'Eficasia Argentina · Contact center',
        periodo: 'Oct 2019 – Aug 2023',
        items: [
          'Created and delivered a 9-month Leadership Development Program (2020–2021) for 17 supervisors, team leaders and coordinators: 15 completed it, with a 92% overall rating.',
          'Delivered in-person and online onboarding for new hires.',
          'Managed the internal LMS and produced e-learning content with Genially, Canva and iSpring; provided feedback and coaching to agents.',
        ],
      },
      {
        cargo: 'Call center agent',
        org: 'Eficasia Argentina · Contact center',
        periodo: 'Jan 2018 – Oct 2019',
        items: ['Customer service on the front line. Promoted to the Training team in 2019.'],
      },
    ],
    formacion: [
      ['MA in Education, Policy and Administration track', 'Universidad Nacional de San Martín (UNSAM)', 'In progress'],
      ['BA in Educational Management · GPA 9.12 / 10', 'Instituto Universitario ESEADE', '2025'],
      ['Teacher Training Program for Professionals (800 h) · GPA 9.71 / 10', 'Universidad FASTA', '2025'],
      ['University Expert in Corporate Training (240 h)', 'Universidad Tecnológica Nacional (UTN), Buenos Aires', '2024'],
      ['Higher Technical Degree in Labor Relations', 'Teclab Instituto Técnico Superior', '2023'],
    ],
    complementaria: 'Train the Trainers (Capacitarte, 2022) · Training and Organizational Development (Capacitarte, 2022) · Agile Methodologies (Universidad Blas Pascal, 2021)',
    herramientas: [
      ['E-learning authoring', 'Articulate Rise 360, iSpring Suite, Genially, Canva, SCORM; HTML, CSS and JavaScript for custom components'],
      ['Platforms', 'Moodle, Canvas LMS, Salesforce'],
      ['Automation', 'Power Automate, Copilot Studio, SharePoint, Microsoft Forms, Airtable, Lovable'],
      ['Generative AI', 'FLUX (images), HeyGen (avatar video), script and content production'],
      ['Management', 'Kanban, Scrumban, training needs analysis, course specification templates'],
    ],
    idiomas: 'Spanish: native · English: intermediate',
  },
};

export const comunes = {
  nombre: 'Franco Islas',
  email: 'francoislas943@gmail.com',
  linkedin: 'linkedin.com/in/franco-gustavo-islas',
  portfolio: 'fislas01.github.io',
};
