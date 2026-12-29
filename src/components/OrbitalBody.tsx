import { motion } from 'framer-motion';

const ORBIT_DURATION = 18;
const CX_KEYFRAMES = [378, 200, 22, 200, 378];
const CY_KEYFRAMES = [200, 266, 200, 134, 200];

export function OrbitalBody() {
  return (
    <div
      className="relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[400px]"
      aria-hidden="true"
    >
      {/* Halo ambiental sutil */}
      <div className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(83,124,255,0.22)_0%,rgba(139,120,255,0.08)_45%,transparent_72%)] blur-2xl" />

      {/* CAPA TRASERA (z-10) */}
      <svg
        viewBox="0 0 400 400"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
      >
        <g transform="rotate(-18 200 200)">
          <path
            d="M 22 200 A 178 66 0 0 1 378 200"
            fill="none"
            stroke="rgba(140, 203, 255, 0.16)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <motion.circle
            r="3.2"
            fill="#8CCBFF"
            animate={{
              cx: CX_KEYFRAMES,
              cy: CY_KEYFRAMES,
              opacity: [0.15, 0, 0.15, 0.75, 0.15],
            }}
            transition={{ duration: ORBIT_DURATION, repeat: Infinity, ease: 'linear' }}
          />
        </g>

        <g transform="rotate(24 200 200)">
          <path
            d="M 52 200 A 148 52 0 0 1 348 200"
            fill="none"
            stroke="rgba(83, 124, 255, 0.18)"
            strokeWidth="1"
          />
        </g>
      </svg>

      {/* CAPA MEDIA (z-20): Planeta / Luna */}
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-20 h-52 w-52 overflow-hidden rounded-full sm:h-60 sm:w-60"
        style={{
          background:
            'radial-gradient(circle at 28% 28%, #1e325c 0%, #0d1830 48%, #050914 82%)',
          boxShadow:
            'inset -22px -18px 40px rgba(3, 6, 15, 0.95), inset 14px 12px 26px rgba(140, 203, 255, 0.28), 0 0 42px rgba(83, 124, 255, 0.2)',
          border: '1px solid rgba(140, 203, 255, 0.16)',
        }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              'repeating-radial-gradient(circle at 70% 80%, transparent 0px, transparent 18px, rgba(140,203,255,0.08) 19px, transparent 21px)',
          }}
        />
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 18% 22%, rgba(234,241,255,0.22) 0%, transparent 45%)',
          }}
        />
      </motion.div>

      {/* CAPA DELANTERA (z-30) */}
      <svg
        viewBox="0 0 400 400"
        className="pointer-events-none absolute inset-0 z-30 h-full w-full overflow-visible"
      >
        <g transform="rotate(-18 200 200)">
          <path
            d="M 22 200 A 178 66 0 0 0 378 200"
            fill="none"
            stroke="rgba(140, 203, 255, 0.36)"
            strokeWidth="1.2"
            strokeDasharray="4 6"
          />
          <motion.circle
            r="3.8"
            fill="#8CCBFF"
            animate={{
              cx: CX_KEYFRAMES,
              cy: CY_KEYFRAMES,
              opacity: [0.85, 1, 0.85, 0, 0.85],
            }}
            transition={{ duration: ORBIT_DURATION, repeat: Infinity, ease: 'linear' }}
          />
        </g>

        <g transform="rotate(24 200 200)">
          <path
            d="M 52 200 A 148 52 0 0 0 348 200"
            fill="none"
            stroke="rgba(83, 124, 255, 0.42)"
            strokeWidth="1.1"
          />
        </g>
      </svg>

      {/* Etiqueta de telemetría discreta */}
      <div className="cosmic-card absolute right-0 bottom-4 z-40 rounded-lg px-3 py-1.5 font-mono text-[10px] tracking-wider text-ice/80 sm:right-2">
        <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-electric" />
        SYS.ORBIT // ACTIVO
      </div>
    </div>
  );
}