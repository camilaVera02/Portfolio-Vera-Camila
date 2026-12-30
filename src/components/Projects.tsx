import { useEffect, useState, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Sparkles,
  X,
} from 'lucide-react';
import { PROYECTOS } from '../data/projects';
import type { Proyecto } from '../types/portfolio';

interface EstadoLente {
  x: number;
  y: number;
  activo: boolean;
}

export function Projects() {
  const [idSeleccionado, setIdSeleccionado] = useState<string>(PROYECTOS[0].id);
  const [proyectoDetalle, setProyectoDetalle] = useState<Proyecto | null>(null);
  const [mapaLentes, setMapaLentes] = useState<Record<string, EstadoLente>>({});

  // Bloquea el scroll de fondo y permite cerrar con Escape cuando el modal está abierto
  useEffect(() => {
    if (!proyectoDetalle) return;

    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const manejarTecla = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') {
        setProyectoDetalle(null);
      }
    };

    window.addEventListener('keydown', manejarTecla);
    return () => {
      document.body.style.overflow = overflowAnterior;
      window.removeEventListener('keydown', manejarTecla);
    };
  }, [proyectoDetalle]);

  const manejarMovimientoPuntero = (
    id: string,
    evento: PointerEvent<HTMLElement>
  ) => {
    if (evento.pointerType !== 'mouse') return;
    const rectangulo = evento.currentTarget.getBoundingClientRect();
    const x = ((evento.clientX - rectangulo.left) / rectangulo.width) * 100;
    const y = ((evento.clientY - rectangulo.top) / rectangulo.height) * 100;

    setMapaLentes((anterior) => ({
      ...anterior,
      [id]: { x, y, activo: true },
    }));
  };

  const manejarSalidaPuntero = (id: string) => {
    setMapaLentes((anterior) => ({
      ...anterior,
      [id]: { x: 50, y: 50, activo: false },
    }));
  };

  const manejarSeleccionTarjeta = (id: string) => {
    setIdSeleccionado(id);
    setMapaLentes((anterior) => {
      const estaActivo = anterior[id]?.activo ?? false;
      return {
        ...anterior,
        [id]: { x: 50, y: 50, activo: !estaActivo },
      };
    });
  };

  return (
    <section
      id="proyectos"
      aria-labelledby="titulo-proyectos"
      className="relative px-5 py-24 sm:px-8"
    >
      {/* Aurora ambiental tenue detrás de la sección */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 -z-10 mx-auto h-72 max-w-5xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(97,230,192,0.09),rgba(83,124,255,0.08)_45%,transparent_75%)] blur-2xl"
      />

      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs italic tracking-wide text-[#8CCBFF]/90">
          «Cada proyecto es un universo de problemas, decisiones y soluciones»
        </p>
        <p className="mt-3 font-mono text-xs tracking-[0.2em] text-[#61E6C0] uppercase">
          03 / EXPLORACIONES
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h2
            id="titulo-proyectos"
            className="font-display text-3xl font-semibold text-[#EAF1FF] sm:text-4xl"
          >
            Proyectos destacados
          </h2>
          <p className="font-mono text-xs text-[#8494B0]">
            Explorando ideas, diseñando soluciones
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {PROYECTOS.map((proyecto, indice) => {
            const lente = mapaLentes[proyecto.id] ?? {
              x: 50,
              y: 50,
              activo: false,
            };
            const estaSeleccionado = proyecto.id === idSeleccionado;

            return (
              <motion.div
                key={proyecto.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileTap={{ scale: 0.985 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: indice * 0.08,
                  ease: 'easeOut',
                }}
                className={proyecto.destacado ? 'md:col-span-2' : ''}
              >
                <article
                  onPointerMove={(evento) =>
                    manejarMovimientoPuntero(proyecto.id, evento)
                  }
                  onPointerLeave={() => manejarSalidaPuntero(proyecto.id)}
                  onClick={() => manejarSeleccionTarjeta(proyecto.id)}
                  style={{
                    transform: lente.activo
                      ? `perspective(950px) rotateX(${(50 - lente.y) * 0.07}deg) rotateY(${(lente.x - 50) * 0.07}deg) scale(1.01)`
                      : undefined,
                  }}
                  className={`group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border bg-[#101B30]/85 p-5 transition duration-200 max-md:transform-none! sm:p-6 ${
                    estaSeleccionado
                      ? 'border-[#8CCBFF]/75'
                      : 'border-[#1B2940] hover:border-[#537CFF]/60'
                  }`}
                >
                  {/* Lente gravitacional + aurora al puntero/toque */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(240px circle at ${lente.x}% ${lente.y}%, rgba(140, 203, 255, 0.22), rgba(83, 124, 255, 0.14) 45%, rgba(97, 230, 192, 0.08) 70%, transparent 85%)`,
                      opacity: lente.activo || estaSeleccionado ? 1 : 0.35,
                    }}
                  />

                  {/* Aurora flotante sutil para mobile (donde no hay cursor) */}
                  <motion.div
                    aria-hidden="true"
                    animate={{
                      x: ['-12%', '16%', '-12%'],
                      y: ['-8%', '10%', '-8%'],
                      opacity: [0.35, 0.72, 0.35],
                    }}
                    transition={{
                      duration: 7 + indice * 1.1,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="pointer-events-none absolute -top-12 left-0 h-36 w-48 rounded-full bg-[radial-gradient(circle,rgba(140,203,255,0.18),rgba(97,230,192,0.08)_55%,transparent_75%)] blur-xl md:hidden"
                  />

                  {/* Anillo orbital sutil con respiración lenta */}
                  <motion.div
                    aria-hidden="true"
                    animate={{
                      scale: [1, 1.07, 1],
                      opacity: [0.45, 0.9, 0.45],
                    }}
                    transition={{
                      duration: 5.5 + indice * 0.7,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className={`pointer-events-none absolute -top-14 -right-14 h-40 w-40 rounded-full border transition-colors duration-300 ${
                      lente.activo
                        ? 'border-[#61E6C0]/55 shadow-[0_0_30px_rgba(83,124,255,0.28)]'
                        : 'border-[#8CCBFF]/20'
                    }`}
                  />

                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#8494B0]">
                      <span>
                        {proyecto.codigoOrbita} · {proyecto.categoria} ·{' '}
                        {proyecto.modalidad}
                      </span>
                      <span className="text-[#61E6C0]">{proyecto.estado}</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold text-[#EAF1FF] sm:text-2xl">
                      {proyecto.titulo}
                    </h3>

                    <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#8494B0]">
                      {proyecto.resumen}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {proyecto.tecnologias.map((tecnologia) => (
                        <span
                          key={tecnologia}
                          className="rounded border border-[#1B2940] bg-[#0A1427]/90 px-2.5 py-1 font-mono text-[11px] text-[#EAF1FF]/90"
                        >
                          {tecnologia}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#1B2940]/80 pt-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#8CCBFF]">
                      <motion.span
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.65, 1, 0.65],
                        }}
                        transition={{
                          duration: 2.8,
                          delay: indice * 0.35,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="inline-flex"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-[#61E6C0]" />
                      </motion.span>
                      {lente.activo ? 'Explorando órbita' : proyecto.periodo}
                    </span>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={(evento) => {
                        evento.stopPropagation();
                        setProyectoDetalle(proyecto);
                      }}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#8CCBFF]/40 bg-[#0A1427]/90 px-3.5 py-2 font-mono text-xs text-[#EAF1FF] transition hover:border-[#61E6C0] sm:w-auto sm:py-1.5"
                    >
                      Descubrir proyecto
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </motion.button>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>
      </div>

      {proyectoDetalle &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={proyectoDetalle.titulo}
            className="fixed inset-0 z-[999] flex items-center justify-center bg-[#050914]/88 p-3 backdrop-blur-md sm:p-6"
            onClick={() => setProyectoDetalle(null)}
          >
            <div
              className="max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#8CCBFF]/40 bg-[#101B30] p-4 text-[#EAF1FF] shadow-2xl [color-scheme:dark] sm:p-6"
              onClick={(evento) => evento.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-mono text-xs text-[#61E6C0]">
                    {proyectoDetalle.codigoOrbita} · {proyectoDetalle.modalidad}{' '}
                    · {proyectoDetalle.periodo}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold">
                    {proyectoDetalle.titulo}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Cerrar ficha"
                  onClick={() => setProyectoDetalle(null)}
                  className="shrink-0 rounded-lg border border-[#1B2940] p-1.5 text-[#8494B0] transition hover:border-[#8CCBFF]/60 hover:text-[#EAF1FF]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#EAF1FF]/90">
                {proyectoDetalle.resumen}
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#1B2940] bg-[#0A1427] p-4">
                  <p className="font-mono text-[10px] tracking-wider text-[#8CCBFF] uppercase">
                    Problema
                  </p>
                  <p className="mt-1.5 text-sm text-[#8494B0]">
                    {proyectoDetalle.problema}
                  </p>
                </div>
                <div className="rounded-xl border border-[#1B2940] bg-[#0A1427] p-4">
                  <p className="font-mono text-[10px] tracking-wider text-[#61E6C0] uppercase">
                    Participación
                  </p>
                  <p className="mt-1.5 text-sm text-[#EAF1FF]">
                    {proyectoDetalle.rolDestacado}
                  </p>
                </div>
              </div>

              <div className="mt-3 rounded-xl border border-[#1B2940] bg-[#0A1427] p-4">
                <p className="font-mono text-[10px] tracking-wider text-[#8CCBFF] uppercase">
                  Objetivos y solución
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-sm text-[#8494B0]">
                  {proyectoDetalle.objetivos.map((objetivo) => (
                    <li key={objetivo}>{objetivo}</li>
                  ))}
                </ul>
                <p className="mt-2.5 text-sm text-[#EAF1FF]/90">
                  {proyectoDetalle.solucion}
                </p>
                <p className="mt-2 font-mono text-xs text-[#8494B0]">
                  Arquitectura: {proyectoDetalle.arquitectura}
                </p>
              </div>

              <div className="mt-3 rounded-xl border border-[#1B2940] bg-[#0A1427] p-4">
                <p className="font-mono text-[10px] tracking-wider text-[#8CCBFF] uppercase">
                  Aprendizajes y estado
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-sm text-[#8494B0]">
                  {proyectoDetalle.aprendizajes.map((aprendizaje) => (
                    <li key={aprendizaje}>{aprendizaje}</li>
                  ))}
                </ul>
                <p className="mt-2 font-mono text-xs text-[#61E6C0]">
                  Estado: {proyectoDetalle.estado}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {proyectoDetalle.tecnologias.map((tecnologia) => (
                  <span
                    key={tecnologia}
                    className="rounded border border-[#1B2940] bg-[#0A1427] px-2.5 py-1 font-mono text-xs text-[#8CCBFF]"
                  >
                    {tecnologia}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#1B2940] pt-4 font-mono text-xs">
                <div className="flex flex-wrap items-center gap-3">
                  {proyectoDetalle.urlRepositorio ? (
                    <a
                      href={proyectoDetalle.urlRepositorio}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#8CCBFF] hover:text-[#61E6C0]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                      Repositorio
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[#8494B0]">
                      <FolderGit2 className="h-3.5 w-3.5 text-[#8CCBFF]/70" />
                      Repo pendiente de cargar
                    </span>
                  )}
                  {proyectoDetalle.urlDemo && (
                    <a
                      href={proyectoDetalle.urlDemo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#61E6C0] hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Demo
                    </a>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setProyectoDetalle(null)}
                  className="w-full rounded-lg border border-[#1B2940] px-3 py-2 text-center text-[#EAF1FF] transition hover:border-[#8CCBFF] sm:w-auto sm:py-1.5"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}