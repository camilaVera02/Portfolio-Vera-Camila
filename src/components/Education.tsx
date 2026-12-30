import { GraduationCap, HeartHandshake, Sparkles } from 'lucide-react';
import { DESTACADO_DOCENCIA, FORMACION } from '../data/education';

interface PropiedadesTituloAnimado {
  texto: string;
  claseColorHover?: string;
}

/**
 * Separa el título en letras individuales para generar un efecto de ola
 * al pasar el cursor por encima de la tarjeta contenedora (clase `group`).
 */
function TituloAnimado({
  texto,
  claseColorHover = 'group-hover:text-[#8CCBFF]',
}: PropiedadesTituloAnimado) {
  let indiceGlobal = 0;

  return (
    <span className="inline-flex flex-wrap gap-x-[0.28em]" aria-label={texto}>
      {texto.split(' ').map((palabra, indicePalabra) => (
        <span
          key={`${palabra}-${indicePalabra}`}
          aria-hidden="true"
          className="inline-flex whitespace-nowrap"
        >
          {palabra.split('').map((caracter) => {
            const retrasoMs = indiceGlobal * 22;
            indiceGlobal += 1;
            return (
              <span
                key={`${caracter}-${retrasoMs}`}
                style={{ transitionDelay: `${retrasoMs}ms` }}
                className={`inline-block transition-all duration-300 ease-out group-hover:-translate-y-1.5 ${claseColorHover}`}
              >
                {caracter}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

export function Education() {
  return (
    <section
      id="formacion"
      aria-labelledby="titulo-formacion"
      className="relative px-5 py-24 sm:px-8"
    >
      {/* Aurora ambiental sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-16 -z-10 mx-auto h-64 max-w-5xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(83,124,255,0.09),rgba(97,230,192,0.07)_50%,transparent_75%)] blur-2xl"
      />

      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs tracking-[0.2em] text-[#61E6C0] uppercase">
          04 / TRAYECTORIA
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h2
            id="titulo-formacion"
            className="font-display text-3xl font-semibold text-[#EAF1FF] sm:text-4xl"
          >
            Formación
          </h2>
          <p className="font-mono text-xs text-[#8494B0]">
            Base académica, técnica y vocación por compartir lo aprendido
          </p>
        </div>

        {/* Tarjetas de formación: Licenciatura destacada arriba + Analista y Redes abajo */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {FORMACION.map((item) => {
            const esPrincipal = item.id === 'licenciatura-informatica';
            const esObtenido = item.id === 'analista-sistemas';

            return (
              <article
                key={item.id}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-[#101B30]/80 p-6 transition duration-200 ${
                  esPrincipal
                    ? 'border-[#537CFF]/55 hover:border-[#8CCBFF] md:col-span-2'
                    : esObtenido
                      ? 'border-[#61E6C0]/45 hover:border-[#61E6C0]'
                      : 'border-[#1B2940] hover:border-[#537CFF]/60'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#8CCBFF]">
                      <GraduationCap className="h-4 w-4 text-[#61E6C0]" />
                      {item.periodo}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] ${
                        esObtenido
                          ? 'border-[#61E6C0]/50 bg-[#61E6C0]/15 text-[#61E6C0]'
                          : 'border-[#537CFF]/35 bg-[#537CFF]/10 text-[#8CCBFF]'
                      }`}
                    >
                      {item.estado}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-[#EAF1FF] sm:text-2xl">
                    <TituloAnimado
                      texto={item.titulo}
                      claseColorHover={
                        esObtenido
                          ? 'group-hover:text-[#61E6C0]'
                          : 'group-hover:text-[#8CCBFF]'
                      }
                    />
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#8494B0]">
                    {item.institucion}
                  </p>

                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#8494B0]">
                    {item.descripcion}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[#1B2940]/80 pt-4 text-sm text-[#EAF1FF]/90">
                    {item.destacados.map((punto) => (
                      <li key={punto} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                            esObtenido ? 'bg-[#61E6C0]' : 'bg-[#537CFF]'
                          }`}
                        />
                        <span>{punto}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Destacado de vocación docente */}
        <article className="group relative mt-6 overflow-hidden rounded-2xl border border-[#61E6C0]/35 bg-[#101B30]/90 p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(97,230,192,0.16),rgba(83,124,255,0.08)_50%,transparent_75%)] blur-xl"
          />

          <div className="relative z-10 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-[#61E6C0] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Lo que me distingue
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#EAF1FF]">
                <TituloAnimado
                  texto={DESTACADO_DOCENCIA.titulo}
                  claseColorHover="group-hover:text-[#61E6C0]"
                />
              </h3>
              <p className="mt-1 font-mono text-xs text-[#8CCBFF]">
                {DESTACADO_DOCENCIA.subtitulo}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#8494B0]">
                {DESTACADO_DOCENCIA.descripcion}
              </p>
            </div>

            <div className="rounded-xl border border-[#1B2940] bg-[#0A1427]/85 p-5">
              <p className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#8CCBFF] uppercase">
                <HeartHandshake className="h-4 w-4 text-[#61E6C0]" />
                Cómo lo llevo a la práctica
              </p>
              <ul className="space-y-2.5 text-sm text-[#EAF1FF]/90">
                {DESTACADO_DOCENCIA.pilares.map((pilar) => (
                  <li key={pilar} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#61E6C0]"
                    />
                    <span>{pilar}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}