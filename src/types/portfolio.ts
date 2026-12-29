export type SectionId =  //definimos secciones del portfolio
  | 'inicio'
  | 'sobre-mi'
  | 'proyectos'
  | 'formacion'
  | 'contacto';

export interface NavItem {
  id: SectionId;
  code: string;
  label: string;
}

export interface ProfileData {
  name: string;
  role: string;
  positioning: string;
  headline: string;
  summary: string;
  availability: {
    enabled: boolean;
    label: string;
  };
  cvUrl: string;
  email: string;
  linkedin: string;
  github: string;
}

export type SkillLevel = 'aplicado' | 'academico' | 'exploracion';

export interface SkillItem {
  name: string;
  category:
    | 'Desarrollo de software'
    | 'Análisis de sistemas'
    | 'Redes e infraestructura'
    | 'Datos y persistencia'
    | 'Inteligencia artificial'
    | 'Gestión colaborativa';
  level: SkillLevel;
  note?: string;
}


export interface Proyecto {
  id: string;
  codigoOrbita: string;
  titulo: string;
  categoria: string;
  periodo: string;
  modalidad: string;
  estado: string;
  resumen: string;
  problema: string;
  objetivos: string[];
  solucion: string;
  arquitectura: string;
  rolDestacado: string;
  aprendizajes: string[];
  tecnologias: string[];
  destacado?: boolean;
  urlRepositorio?: string;
  urlDemo?: string;
}

export interface ItemFormacion {
  id: string;
  titulo: string;
  institucion: string;
  periodo: string;
  estado: string;
  descripcion: string;
  destacados: string[];
}

export interface DestacadoDocencia {
  titulo: string;
  subtitulo: string;
  descripcion: string;
  pilares: string[];
}

export interface CanalContacto {
  id: string;
  etiqueta: string;
  valor: string;
  href: string;
  tipo: 'correo' | 'enlace';
}

export interface DatosContacto {
  correo: string;
  ubicacion: string;
  disponibilidad: string;
  canales: CanalContacto[];
}