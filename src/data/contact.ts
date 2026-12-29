import type { DatosContacto } from '../types/portfolio';

export const DATOS_CONTACTO: DatosContacto = {
  correo: 'camilaariadnavera@gmail.com',
  ubicacion: 'Buenos Aires, Argentina',
  disponibilidad:
    'Abierta a roles junior / entry-level en Soporte IT, Análisis de Datos o Desarrollo, con flexibilidad horaria para cursar.',
  canales: [
    {
      id: 'correo',
      etiqueta: 'Correo electrónico',
      valor: 'camilaariadnavera@gmail.com',
      href: 'mailto:camilaariadnavera@gmail.com',
      tipo: 'correo',
    },
    {
      id: 'github',
      etiqueta: 'GitHub',
      valor: 'github.com/camilaVera02',
      href: 'https://github.com/camilaVera02',
      tipo: 'enlace',
    },
    {
      id: 'linkedin',
      etiqueta: 'LinkedIn',
      valor: 'linkedin.com/in/camila-vera-487a8624b',
      href: 'https://www.linkedin.com/in/camila-vera-487a8624b',
      tipo: 'enlace',
    },
  ],
};