import { motion } from 'framer-motion';
import { ArrowDownRight, FileDown, FolderGit2 } from 'lucide-react';
import { OrbitalBody } from '../components/OrbitalBody';
import { PROFILE } from '../data/profile';

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[calc(100vh-4rem)] items-center px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Columna izquierda: identidad y acciones */}
        <motion.div
          initial={{ opacity: 0.9, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          {/* Indicador de disponibilidad configurable */}
          {PROFILE.availability.enabled && (
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-ice/20 bg-cosmic-800/75 px-3.5 py-1.5 font-mono text-[11px] text-ice/90">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-electric" />
              </span>
              {PROFILE.availability.label}
            </div>
          )}

          <p className="font-mono text-xs tracking-[0.22em] text-ice/80 uppercase">
            Hola, soy
          </p>

          <h1 className="mt-2 font-display text-5xl font-bold tracking-tight text-starlight sm:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-r from-starlight via-starlight to-ice bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>

          <p className="mt-2 font-display text-xl font-medium text-ice/90 sm:text-2xl">
            {PROFILE.role}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-nebula sm:text-lg">
            {PROFILE.summary}
          </p>

          <p className="mt-3 font-mono text-xs text-nebula/80">
            {PROFILE.positioning}
          </p>

          {/* Botones principales */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#sobre-mi"
              className="inline-flex items-center gap-2 rounded-lg bg-electric px-5 py-2.5 text-sm font-medium text-starlight transition hover:bg-electric/90"
            >
              Explorar portfolio
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 rounded-lg border border-ice/25 bg-cosmic-800/70 px-5 py-2.5 text-sm font-medium text-starlight transition hover:border-ice/50 hover:bg-cosmic-800"
            >
              <FolderGit2 className="h-4 w-4 text-ice" />
              Ver proyectos
            </a>

            <a
              href={PROFILE.cvUrl}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-ice/15 px-4 py-2.5 font-mono text-xs text-ice transition hover:border-ice/40 hover:bg-ice/5"
            >
              <FileDown className="h-4 w-4" />
              Descargar CV
            </a>
          </div>
        </motion.div>

        {/* Columna derecha: elemento astronómico */}
        <motion.div
          initial={{ opacity: 0.85, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <OrbitalBody />
        </motion.div>
      </div>
    </section>
  );
}