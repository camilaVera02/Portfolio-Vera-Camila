import type { NavItem, ProfileData } from '../types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', code: '01', label: 'Inicio' },
  { id: 'sobre-mi', code: '02', label: 'Sobre mí' },
  { id: 'proyectos', code: '03', label: 'Proyectos' },
  { id: 'formacion', code: '04', label: 'Formación' },
  { id: 'docencia', code: '05', label: 'Docencia' },
  { id: 'contacto', code: '06', label: 'Contacto' },
];

export const PROFILE: ProfileData = {
  name: 'Camila Vera',
  role: 'Analista en Informática',
  positioning:
    'Analista en Informática | Desarrollo de Software | Análisis de Sistemas | Tecnología e Innovación',
  headline: 'HOLA, SOY CAMILA VERA',
  summary:
    'Explorando ideas, analizando problemas y construyendo soluciones tecnológicas.',
  availability: {
    enabled: true,
    label: 'Disponible para oportunidades IT · Modalidad híbrida / remota',
  },
  cvUrl: 'public/CV_Camila_Vera.pdf',
  email: 'camilaariadnavera@gmail.com',
  linkedin: 'www.linkedin.com/in/camila-vera-487a8624b',
  github: 'https://github.com/camilaVera02',
};
