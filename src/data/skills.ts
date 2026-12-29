import type { SkillItem } from '../types/portfolio';

export const SKILLS: SkillItem[] = [
  // Lenguajes
  { name: 'JavaScript', category: 'Desarrollo de software', level: 'aplicado' },
  { name: 'Python', category: 'Desarrollo de software', level: 'aplicado' },
  { name: 'Java', category: 'Desarrollo de software', level: 'academico' },
  { name: 'C++', category: 'Desarrollo de software', level: 'academico' },

  // Frontend
  { name: 'HTML5', category: 'Desarrollo de software', level: 'aplicado' },
  { name: 'CSS3', category: 'Desarrollo de software', level: 'aplicado' },
  { name: 'React', category: 'Desarrollo de software', level: 'aplicado' },
  { name: 'Bootstrap 5', category: 'Desarrollo de software', level: 'aplicado' },

  // Backend y APIs
  { name: 'Node.js', category: 'Desarrollo de software', level: 'academico' },
  { name: 'FastAPI', category: 'Desarrollo de software', level: 'academico' },
  { name: 'GraphQL', category: 'Desarrollo de software', level: 'academico' },
  { name: 'APIs REST', category: 'Desarrollo de software', level: 'exploracion', note: 'Básico' },
  { name: 'Sockets', category: 'Redes e infraestructura', level: 'exploracion', note: 'Básico' },

  // Bases de datos
  { name: 'PostgreSQL', category: 'Datos y persistencia', level: 'academico' },
  { name: 'MySQL', category: 'Datos y persistencia', level: 'academico' },

  // Redes y simulación
  { name: 'Simuladores Cisco', category: 'Redes e infraestructura', level: 'academico' },
  { name: 'Fundamentos de redes', category: 'Redes e infraestructura', level: 'academico' },

  // Herramientas y gestión
  { name: 'Git / GitHub', category: 'Gestión colaborativa', level: 'aplicado' },
  { name: 'Vercel', category: 'Gestión colaborativa', level: 'aplicado' },
  { name: 'Trello', category: 'Gestión colaborativa', level: 'academico' },
  { name: 'Jira', category: 'Gestión colaborativa', level: 'academico' },
  { name: 'Figma', category: 'Análisis de sistemas', level: 'exploracion', note: 'Básico' },

  // IA y análisis
  {
    name: 'IA asistida al desarrollo',
    category: 'Inteligencia artificial',
    level: 'exploracion',
    note: 'En exploración',
  },
];