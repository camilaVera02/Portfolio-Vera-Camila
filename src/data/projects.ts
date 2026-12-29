import type { Proyecto } from '../types/portfolio';

export const PROYECTOS: Proyecto[] = [
  {
    id: 'syssentinel',
    codigoOrbita: '01',
    titulo: 'SysSentinel — Monitor de Procesos y Servidores',
    categoria: 'Infraestructura y monitoreo',
    periodo: '2026',
    modalidad: 'Proyecto colaborativo (5 integrantes)',
    estado: 'Proyecto académico',
    resumen:
      'Supervisión de servicios y procesos críticos con interfaz de monitoreo y alertas.',
    problema:
      'Centralizar el seguimiento de procesos y el estado operativo de servidores sin perder legibilidad en tiempo de consulta.',
    objetivos: [
      'Visualizar el estado de servicios y procesos críticos.',
      'Integrar un frontend ágil con backend y persistencia relacional.',
    ],
    solucion:
      'Interfaz de monitoreo construida sobre React y Vite conectada a servicios backend en Python/FastAPI, PostgreSQL, psutil y notificaciones vía Telegram Bot API.',
    arquitectura:
      'Cliente web (React + Vite) consumiendo APIs de monitoreo respaldadas por FastAPI, recolección con psutil, base PostgreSQL y canal de alertas.',
    rolDestacado:
      'Desarrollo frontend y construcción de la interfaz de monitoreo.',
    aprendizajes: [
      'Coordinación de contratos de datos entre interfaz y backend en un equipo de 5 personas.',
      'Diseño de vistas operativas claras para lectura rápida de estados.',
    ],
    tecnologias: [
      'React',
      'Vite',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'psutil',
      'Telegram Bot API',
    ],
    urlRepositorio: 'https://github.com/fede-jz/Proyecto-POO3.git',
    destacado: true,
  },
  {
    id: 'cfu-tech',
    codigoOrbita: '02',
    titulo: 'CFU Tech - Study Center',
    categoria: 'Plataforma educativa',
    periodo: '2026',
    modalidad: 'Proyecto colaborativo (3 integrantes)',
    estado: 'Finalizado · backend sin despliegue activo',
    resumen:
      'Plataforma educativa que centraliza contenidos de Informática, resúmenes, bibliografía y recursos audiovisuales.',
    problema:
      'Dispersión de apuntes, resúmenes y referencias de cursada en distintos canales para estudiantes de Informática.',
    objetivos: [
      'Reunir material teórico y audiovisual en una estructura navegable.',
      'Exponer consultas estructuradas mediante GraphQL.',
    ],
    solucion:
      'Interfaz web con HTML, CSS, JavaScript y Bootstrap 5 integrada a una capa de consultas con Node.js, GraphQL y Apollo Server.',
    arquitectura:
      'Frontend estático/componentizado sobre Bootstrap 5 conectado a un servidor GraphQL con Apollo Server en Node.js.',
    rolDestacado: 'Coordinación del equipo y desarrollo full stack.',
    aprendizajes: [
      'Organización de entregables y alcance con un equipo de 3 integrantes.',
      'Documentar con transparencia qué partes tienen despliegue activo y cuáles no.',
    ],
    tecnologias: [
      'HTML',
      'CSS',
      'JavaScript',
      'Bootstrap 5',
      'Node.js',
      'GraphQL',
      'Apollo Server',
    ],
    urlRepositorio: 'https://github.com/camilaVera02/CFU-TECH.git',
    urlDemo: 'https://cfu-tech.vercel.app/',
  },
  {
    id: 'transporte-bicicletas',
    codigoOrbita: '03',
    titulo: 'Sistema de Transporte de Bicicletas',
    categoria: 'Algoritmos y grafos',
    periodo: '2025-2026',
    modalidad: 'Proyecto colaborativo (3 integrantes)',
    estado: 'Simulación backend',
    resumen:
      'Simulación backend de bicicletas compartidas con grafos y algoritmos de caminos mínimos para rutas.',
    problema:
      'Modelar estaciones y recorridos de movilidad compartida para evaluar rutas eficientes.',
    objetivos: [
      'Representar la red de estaciones como grafo.',
      'Calcular caminos mínimos dentro de la simulación.',
    ],
    solucion:
      'Motor de simulación en Python apoyado en bibliotecas de grafos para resolución de trayectos.',
    arquitectura:
      'Módulos Python de modelado de red, cálculo de rutas y simulación sin dependencia de interfaz compleja.',
    rolDestacado: 'Lógica de simulación backend y planificación de rutas.',
    aprendizajes: [
      'Traducción de problemas de movilidad a estructuras de grafos verificables, aprendizaje y combinación de algoritmos óptimos de búsqueda.',
    ],
    tecnologias: ['Python', 'Bibliotecas para grafos', 'Algoritmos de caminos mínimos'],
    urlRepositorio:'https://github.com/wzseba/sistemaTransporte.git',
  },
  {
    id: 'muebles-alberto-rosana',
    codigoOrbita: '04',
    titulo: 'Muebles Alberto & Rosana',
    categoria: 'Sitio comercial',
    periodo: '2025-2026',
    modalidad: 'Desarrollo individual',
    estado: 'Sitio publicado',
    resumen:
      'Sitio web para un emprendimiento de fabricación y venta de muebles a medida, con desarrollo de interfaz y publicación.',
    problema:
      'Contar con presencia digital propia para mostrar trabajos a medida y canalizar consultas.',
    objetivos: [
      'Presentar catálogo y propuesta del taller con identidad clara.',
      'Publicar el sitio en producción con ciclo completo individual.',
    ],
    solucion:
      'Aplicación web desarrollada en React y CSS, desplegada en Vercel.',
    arquitectura:
      'SPA ligera en React + CSS optimizada para carga rápida y publicación continua.',
    rolDestacado: 'Interfaz web y despliegue en producción.',
    aprendizajes: [
      'Relevamiento, iteración visual y puesta en línea sin depender de terceros.',
    ],
    tecnologias: ['React', 'CSS', 'Vercel'],
    urlRepositorio:'https://github.com/camilaVera02/Muebles-Alberto-Rosana.git',
    urlDemo: 'https://muebles-alberto-rosana-xi.vercel.app/',
  },
];