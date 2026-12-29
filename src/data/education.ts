import type { DestacadoDocencia, ItemFormacion } from '../types/portfolio';

export const FORMACION: ItemFormacion[] = [
  {
    id: 'licenciatura-informatica',
    titulo: 'Licenciatura en Informática',
    institucion: 'Carrera principal · Últimos 2 años (3.º año completado)',
    periodo: 'En curso',
    estado: 'Carrera principal',
    descripcion:
      'Formación universitaria integral en desarrollo de software, arquitectura, análisis de datos, sistemas distribuidos y gestión de proyectos IT.',
    destacados: [
      '3.º año completado; cursando el tramo final de la carrera.',
      'Especificación de requerimientos, POO, interfaces y planificación ágil (Scrum / Jira).',
      'Análisis estadístico en R, sistemas distribuidos y documentación técnica.',
    ],
  },
  {
    id: 'analista-sistemas',
    titulo: 'Analista en Sistemas',
    institucion: 'Título intermedio · Licenciatura en Informática',
    periodo: 'Completado',
    estado: 'Título obtenido',
    descripcion:
      'Título intermedio alcanzado al completar el tercer año de la Licenciatura en Informática. Formación acreditada para diseñar, analizar e implementar soluciones informáticas.',
    destacados: [
      'Relevamiento, modelado y especificación de requerimientos de software.',
      'Desarrollo web frontend y lógica backend orientada a proyectos reales.',
      'Base sólida en estructuras de datos, bases de datos y trabajo colaborativo.',
    ],
  },
  {
    id: 'tecnicatura-redes',
    titulo: 'Tecnicatura en Redes',
    institucion: 'Formación técnica complementaria',
    periodo: 'En curso',
    estado: 'Complementaria',
    descripcion:
      'Profundización en infraestructura de redes, configuración de dispositivos, electrónica analógica y digital, y diagnóstico práctico de hardware.',
    destacados: [
      'Configuración y simulación de redes (Cisco).',
      'Diagnóstico y resolución de problemas de hardware y conectividad.',
      'Electrónica analógica y digital aplicada.',
    ],
  },
];

export const DESTACADO_DOCENCIA: DestacadoDocencia = {
  titulo: 'La enseñanza como vocación',
  subtitulo: 'Compartir conocimiento también es construir sistemas',
  descripcion:
    'Disfruto explicar conceptos complejos de forma simple, visual y práctica. Más que dar respuestas rápidas, me interesa acompañar procesos de aprendizaje: armar resúmenes claros, guiar paso a paso y ayudar a que otras personas ganen confianza con la tecnología.',
  pilares: [
    'Explicaciones claras y visuales, sin vueltas innecesarias.',
    'Materiales consolidados y guías prácticas para estudiar mejor.',
    'Acompañamiento cercano en proyectos, cursadas y resolución de dudas.',
  ],
};