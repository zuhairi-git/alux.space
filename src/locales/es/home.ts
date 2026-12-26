import type { HomeLocaleCopy } from '../../data/homeCopy';

export default {
  name: 'Ali Al-Zuhairi',
  statement: 'es ==responsable de producto y líder de diseño== en Helsinki y transforma sistemas empresariales y de IA complejos en ==productos en los que las personas confían.==',
  door: {
    place: 'Helsinki',
    headline: 'Productos\ndignos de\n==confianza.==',
    body: 'Responsable de producto y líder de diseño. Convierto sistemas empresariales y de IA complejos en productos serenos y claros.',
    action: 'Ver los trabajos',
    follow: 'Sigue la luz.',
    scroll: 'Desplázate para caminar',
  },
  work: {
    eyebrow: 'Trabajos seleccionados',
    title: 'Hechos para la complejidad real.',
    line: 'Donde un error cuesta dinero, salud, confianza o un empleo.',
    entries: {
      'market-intelligence': 'Análisis donde cada dato enlaza a su fuente.',
      'healthcare-prioritization': 'Normas, deuda técnica e ingresos, sopesados.',
      delegate: 'Agentes de IA que puedes frenar y revisar.',
      jobseeking: 'Búsqueda que explica por qué encajas.',
    },
  },
  path: { title: 'De Damasco a Helsinki.' },
  stops: { label: 'El camino por esta página', door: 'La puerta', work: 'Los trabajos', path: 'El camino hasta aquí', room: 'La habitación', shore: 'La otra orilla' },

  works: {
    groups: { all: 'Todos', flagship: 'Productos', strategy: 'Estrategia e IA', games: 'Juegos' },
    find: 'Buscar',
    findHint: 'un nombre o un tema',
    viewAll: 'Ver los {{count}} casos de estudio',
    readCase: 'Leer caso de estudio',
    inBrowser: 'En el navegador',
    platforms: { web: 'Web', desktop: 'Escritorio', mobile: 'Móvil' },
    prototypes: { web: 'Portal de escritorio', ios: 'Aplicación para iOS 26', android: 'Aplicación para Android 16' },
    keyLines: {
      'market-intelligence': 'Cada resumen de IA ==enlaza a informes financieros== y transcripciones de presentaciones de resultados',
      jobseeking: 'Desglose de compatibilidad por ==habilidades, desplazamiento, turnos y salario==',
    },
  },
  complexity: 'El software empresarial rara vez falla por falta de funciones. Los problemas aparecen cuando ==la complejidad desborda al usuario.==',
  careerHeading: 'Trayectoria profesional',
  career: [
    {
      role: 'Responsable de producto y diseñador sénior',
      company: 'Webropol · Helsinki',
      period: '2023 – actualidad',
      points: [
        'Coordino los backlogs de equipos internacionales y lidero la experiencia de la plataforma',
        'Impulso encuestas y análisis asistidos por IA y la gobernanza del sistema de diseño entre productos',
        'Conecto la investigación inicial, la dirección y el desarrollo ágil',
      ],
    },
    {
      role: 'Diseñador de producto sénior',
      company: 'Reslink Solutions · Espoo',
      period: '2016–2023 · 7 años',
      points: ['Diseñé aplicaciones SaaS B2B móviles y web para operaciones de campo de clientes internacionales.'],
    },
    {
      role: 'Diseñador UI/UX',
      company: 'Reslink Solutions · Helsinki',
      period: '2014–2016 · 2 años',
      points: ['Establecí patrones de UX móvil, ciclos de pruebas de usabilidad y bibliotecas de componentes.'],
    },
  ],
  about: [
    'Transformo flujos complejos, requisitos normativos y capacidades probabilísticas de IA en sistemas comprensibles.',
    'Trabajo con gestión de producto, sistemas de diseño y arquitectura frontend para convertir planes estratégicos en software verificable y listo para producción.',
  ],
  capabilitiesHeading: 'Competencias clave',
  capabilities: [
    {
      title: 'Estrategia y gestión de producto',
      desc: 'Hojas de ruta orientadas a resultados, equilibrio entre RICE y cumplimiento y coordinación con las partes interesadas.',
    },
    {
      title: 'Arquitectura de UX nativa de IA',
      desc: 'Citas basadas en fuentes, niveles de autonomía, ergonomía de copilotos y evaluaciones.',
    },
    {
      title: 'Sistemas de diseño con varios temas',
      desc: 'Tokens CSS semánticos, WCAG 2.2 AA y soporte equivalente para RTL y varios sistemas de escritura.',
    },
    {
      title: 'Prototipos en código de alta fidelidad',
      desc: 'Prototipos con acabado de producción en Next.js, React, TypeScript y Tailwind.',
    },
  ],
  stackHeading: 'Herramientas y tecnología',
  stackGroups: [
    { label: 'Producto e investigación', items: ['Jira', 'Confluence', 'Linear', 'Maze', 'Dovetail', 'Amplitude'] },
    { label: 'Diseño y sistemas', items: ['Figma', 'Tokens Studio', 'FigJam', 'Storybook', 'WCAG 2.2 / axe'] },
    { label: 'Ingeniería e IA', items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind v4', 'Claude / OpenAI / Gemini'] },
  ],
  spokenHeading: 'Idiomas de trabajo',
  spokenLanguages: [
    { code: 'en', name: 'English', level: 'Dirección y trabajo diario' },
    { code: 'fi', name: 'Suomi', level: 'Nivel básico' },
    { code: 'ar', name: 'العربية', level: 'Lengua materna' },
  ],
  editorialTitle: 'Artículos y episodios de pódcast sobre el juicio humano en la era de la IA.',
  allArticlesCta: 'Ver todos los artículos',
  playAudioCta: 'Reproducir episodio',
  pauseAudioCta: 'Pausar reproducción',
  openAudioStudioCta: 'Abrir el estudio de audio',
  contactTitle: '¿Estás creando un producto ambicioso de IA o ampliando un sistema de diseño?',
  contactLinkedin: 'Conectar en LinkedIn',
} satisfies HomeLocaleCopy;
