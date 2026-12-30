import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import { DATOS_CONTACTO } from '../data/contact';

function AstronautaEnLaLuna() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto mt-12 flex h-56 w-56 items-end justify-center select-none sm:h-64 sm:w-64"
    >
      {/* Halo suave detrás de la luna */}
      <div className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(140,203,255,0.18),rgba(97,230,192,0.08)_50%,transparent_72%)] blur-xl" />

      <svg
        viewBox="0 0 240 240"
        className="relative z-10 h-full w-full overflow-visible"
      >
        <defs>
          <radialGradient id="gradienteLuna" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#DDE8FF" />
            <stop offset="65%" stopColor="#9DB2D6" />
            <stop offset="100%" stopColor="#5D7199" />
          </radialGradient>
        </defs>

        {/* Estrellitas titilando alrededor */}
        <motion.circle
          cx="34"
          cy="58"
          r="2"
          fill="#8CCBFF"
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="204"
          cy="48"
          r="2.4"
          fill="#61E6C0"
          animate={{ opacity: [0.25, 0.95, 0.25], scale: [0.85, 1.15, 0.85] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="188"
          cy="94"
          r="1.6"
          fill="#EAF1FF"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="52"
          cy="102"
          r="1.5"
          fill="#EAF1FF"
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Luna */}
        <g>
          <circle cx="120" cy="182" r="78" fill="url(#gradienteLuna)" />
          <ellipse cx="86" cy="166" rx="14" ry="8" fill="#7D93BA" opacity="0.55" />
          <ellipse cx="148" cy="176" rx="11" ry="6.5" fill="#7D93BA" opacity="0.5" />
          <ellipse cx="116" cy="204" rx="17" ry="8.5" fill="#6F85AC" opacity="0.45" />
          <ellipse cx="164" cy="154" rx="6" ry="3.5" fill="#7D93BA" opacity="0.45" />
        </g>

        {/* Astronauta con flotación suave */}
        <motion.g
          animate={{ y: [0, -2.5, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Sombra sobre la luna */}
          <ellipse cx="120" cy="112" rx="18" ry="4" fill="#3C4E70" opacity="0.4" />

          {/* Piernas */}
          <rect x="108" y="88" width="9" height="22" rx="4.5" fill="#EAF1FF" />
          <rect x="123" y="88" width="9" height="22" rx="4.5" fill="#EAF1FF" />
          <rect x="107" y="105" width="11" height="6" rx="3" fill="#537CFF" />
          <rect x="122" y="105" width="11" height="6" rx="3" fill="#537CFF" />

          {/* Mochila espacial */}
          <rect x="102" y="60" width="36" height="26" rx="6" fill="#8CCBFF" opacity="0.55" />

          {/* Torso */}
          <rect x="105" y="58" width="30" height="34" rx="10" fill="#EAF1FF" />
          <rect x="113" y="68" width="14" height="10" rx="3" fill="#101B30" />
          <circle cx="117" cy="73" r="1.8" fill="#61E6C0" />
          <circle cx="123" cy="73" r="1.8" fill="#8CCBFF" />

          {/* Brazo izquierdo apoyado */}
          <path
            d="M107 65 C98 73, 97 82, 100 89"
            fill="none"
            stroke="#EAF1FF"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Brazo derecho anclado al hombro y saludando */}
          {/* Hombro fijo unido al torso */}
<circle cx="132" cy="65" r="4.5" fill="#EAF1FF" />

{/* Brazo saludando con pivote exacto en (132, 65) */}
<g>
  <animateTransform
    attributeName="transform"
    type="rotate"
    values="-8 132 65; 16 132 65; -4 132 65; 16 132 65; -8 132 65"
    keyTimes="0; 0.25; 0.5; 0.75; 1"
    dur="2.1s"
    repeatCount="indefinite"
  />
  <path
    d="M132 65 L144 54 L149 41"
    fill="none"
    stroke="#EAF1FF"
    strokeWidth="8"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
  <circle cx="150" cy="39" r="4.3" fill="#EAF1FF" />
  <circle cx="153" cy="35" r="2" fill="#61E6C0" />
</g>

          {/* Casco */}
          <circle cx="120" cy="40" r="19" fill="#EAF1FF" />
          {/* Visor espacial */}
          <rect x="106" y="30" width="28" height="19" rx="9" fill="#0B1426" />
          <path
            d="M111 35 C115 32, 122 32, 126 35"
            fill="none"
            stroke="#8CCBFF"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* Antena */}
          <line x1="120" y1="21" x2="120" y2="12" stroke="#8CCBFF" strokeWidth="2" />
          <circle cx="120" cy="10" r="3" fill="#61E6C0" />
        </motion.g>
      </svg>
    </div>
  );
}

export function Contact() {
  const [correoCopiado, setCorreoCopiado] = useState(false);

  const urlGmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    DATOS_CONTACTO.correo
  )}&su=${encodeURIComponent('Contacto desde portfolio')}`;

  const copiarCorreo = async () => {
    try {
      await navigator.clipboard.writeText(DATOS_CONTACTO.correo);
      setCorreoCopiado(true);
      window.setTimeout(() => setCorreoCopiado(false), 2200);
    } catch {
      // Sin aviso ruidoso si el navegador bloquea el portapapeles
    }
  };

  return (
    <section
      id="contacto"
      aria-labelledby="titulo-contacto"
      className="relative overflow-hidden px-5 pt-24 pb-16 sm:px-8"
    >
      {/* Aurora ambiental de cierre */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 mx-auto h-80 max-w-4xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(97,230,192,0.12),rgba(83,124,255,0.09)_50%,transparent_75%)] blur-2xl"
      />

      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs tracking-[0.2em] text-[#61E6C0] uppercase">
          05 / CONEXIÓN
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h2
            id="titulo-contacto"
            className="font-display text-3xl font-semibold text-[#EAF1FF] sm:text-4xl"
          >
            Contacto
          </h2>
          
        </div>

        <p className="mt-4 font-mono text-xs text-[#8494B0]">
          Conversamos sobre proyectos, equipos o propuestas IT
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#8494B0]">
          {DATOS_CONTACTO.disponibilidad}
        </p>
        <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#8CCBFF]">
          <MapPin className="h-3.5 w-3.5 text-[#61E6C0]" />
          {DATOS_CONTACTO.ubicacion}
        </p>

        {/* Acciones directas: Gmail web + copiar correo */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
        >
          <motion.a
            href={urlGmail}
            target="_blank"
            rel="noreferrer"
            whileTap={{ scale: 0.97 }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#61E6C0]/55 bg-[#61E6C0]/15 px-5 py-2.5 font-mono text-xs text-[#EAF1FF] transition hover:bg-[#61E6C0]/25 sm:w-auto"
          >
            <Mail className="h-4 w-4 text-[#61E6C0]" />
            Escribirme por Gmail
            <ArrowUpRight className="h-3.5 w-3.5" />
          </motion.a>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={copiarCorreo}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#8CCBFF]/40 bg-[#101B30]/90 px-5 py-2.5 font-mono text-xs text-[#EAF1FF] transition hover:border-[#61E6C0] sm:w-auto"
          >
            {correoCopiado ? (
              <>
                <Check className="h-4 w-4 text-[#61E6C0]" />
                Correo copiado
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[#8CCBFF]" />
                Copiar correo
              </>
            )}
          </motion.button>
        </motion.div>

        {/* Tarjetas de canales */}
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {DATOS_CONTACTO.canales.map((canal, indice) => (
            <motion.a
              key={canal.id}
              href={canal.tipo === 'correo' ? urlGmail : canal.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileTap={{ scale: 0.975 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: indice * 0.08,
                ease: 'easeOut',
              }}
              className="group relative flex items-center justify-between overflow-hidden rounded-xl border border-[#1B2940] bg-[#101B30]/80 px-4 py-3.5 text-sm transition hover:border-[#8CCBFF]/60"
            >
              {/* Destello suave en mobile */}
              <motion.span
                aria-hidden="true"
                animate={{
                  x: ['-120%', '220%'],
                }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  repeatDelay: 2.2 + indice * 0.6,
                  delay: indice * 0.7,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(140,203,255,0.12),rgba(97,230,192,0.08),transparent)] md:hidden"
              />

              <div className="relative z-10 min-w-0">
                <p className="font-mono text-[11px] text-[#8494B0]">
                  {canal.etiqueta}
                </p>
                <p className="truncate text-[#EAF1FF]">{canal.valor}</p>
              </div>
              <motion.span
                aria-hidden="true"
                animate={{ x: [0, 2, 0], y: [0, -2, 0] }}
                transition={{
                  duration: 2.6,
                  delay: indice * 0.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative z-10 shrink-0 md:transform-none!"
              >
                <ArrowUpRight className="h-4 w-4 text-[#61E6C0]" />
              </motion.span>
            </motion.a>
          ))}
        </div>

        {/* Escena animada final: luna + astronauta saludando */}
        <AstronautaEnLaLuna />

        {/* Cierre con derechos de autor */}
        <footer className="mt-10 border-t border-[#1B2940]/80 pt-6 font-mono text-xs text-[#8494B0]">
          © 2026 Camila Vera · Todos los derechos reservados.
        </footer>
      </div>
    </section>
  );
}