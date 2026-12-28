export type SectionId =  //definimos secciones del portfolio
  | 'inicio'
  | 'sobre-mi'
  | 'areas'
  | 'proyectos'
  | 'formacion'
  | 'docencia'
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