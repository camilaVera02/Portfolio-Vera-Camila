export function About() {
  return (
    <section id="sobre-mi" className="px-5 py-24 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs tracking-[0.2em] text-ice/75 uppercase">
            02 // Sobre mí
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-starlight sm:text-4xl">
            Análisis, código y acompañamiento técnico
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-nebula">
            <p>
              Soy Camila Vera, Analista en Informática, estudiante de la
              Licenciatura en Informática y la Tecnicatura Universitaria en Redes y Comunicaciones
              en la UNO (Universidad Nacional del Oeste), además de cursar Desarrollo Full Stack en Fundación Pescar.
            </p>
            <p>
              Me interesa entender los problemas antes de programar: participé en proyectos
              individuales y grupales que combinan interfaces, APIs, bases de datos y redes,
              siempre priorizando claridad, trabajo en equipo y aprendizaje continuo.
            </p>
            <p>
              También disfruto la docencia: mi rol como Ayudante de Cátedra en Arquitectura de
              Computadoras y el reacondicionamiento IT reforzaron mi forma de explicar sistemas
              complejos con simpleza.
            </p>
          </div>
        </div>

        <div className="cosmic-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
          <div className="space-y-4 font-mono text-xs">
            <div className="border-b border-ice/10 pb-3">
              <p className="text-nebula/70">UBICACIÓN</p>
              <p className="mt-1 text-starlight">Merlo, Buenos Aires</p>
            </div>
            <div className="border-b border-ice/10 pb-3">
              <p className="text-nebula/70">FORMACIÓN ACTUAL</p>
              <p className="mt-1 text-starlight">
                UNO · Lic. en Informática / Redes
              </p>
            </div>
            <div>
              <p className="text-nebula/70">DOCENCIA &amp; PRÁCTICA</p>
              <p className="mt-1 text-starlight">
                Ayudante de Cátedra (Arq. de Computadoras) · Soporte IT
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}