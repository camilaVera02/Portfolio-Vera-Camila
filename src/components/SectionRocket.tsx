import { useEffect, useState } from 'react';
import { useScroll, useSpring } from 'framer-motion';

interface Pt {
  x: number;
  y: number;
}

const SEGMENTS: Array<[Pt, Pt, Pt, Pt]> = [
  [
    { x: 90, y: 16 },
    { x: 78, y: 24 },
    { x: 93, y: 33 },
    { x: 66, y: 42 },
  ],
  [
    { x: 66, y: 42 },
    { x: 30, y: 50 },
    { x: 24, y: 60 },
    { x: 74, y: 69 },
  ],
  [
    { x: 74, y: 69 },
    { x: 92, y: 76 },
    { x: 38, y: 84 },
    { x: 56, y: 92 },
  ],
];

function evalCubic(t: number, a: Pt, b: Pt, c: Pt, d: Pt): Pt {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  return {
    x: uu * u * a.x + 3 * uu * t * b.x + 3 * u * tt * c.x + tt * t * d.x,
    y: uu * u * a.y + 3 * uu * t * b.y + 3 * u * tt * c.y + tt * t * d.y,
  };
}

function sampleTrajectory(progress: number) {
  const clamped = Math.max(0, Math.min(1, progress));
  const totalSegs = SEGMENTS.length;
  const scaled = clamped * totalSegs;
  const segIdx = Math.min(totalSegs - 1, Math.floor(scaled));
  const localT =
    segIdx === totalSegs - 1 && clamped === 1 ? 1 : scaled - segIdx;
  const [a, b, c, d] = SEGMENTS[segIdx];

  const pt = evalCubic(localT, a, b, c, d);
  const eps = 0.02;
  const prev = evalCubic(Math.max(0, localT - eps), a, b, c, d);
  const next = evalCubic(Math.min(1, localT + eps), a, b, c, d);

  const dx = (next.x - prev.x) * 1.35;
  const dy = next.y - prev.y;
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

  return { x: pt.x, y: pt.y, angle, progress: clamped };
}

export function SectionRocket() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  const [pose, setPose] = useState(() => sampleTrajectory(0));

  useEffect(() => {
    const sync = (value: number) => setPose(sampleTrajectory(value));
    sync(smoothProgress.get());
    return smoothProgress.on('change', sync);
  }, [smoothProgress]);

  const svgD = SEGMENTS.map(
    ([a, b, c, d], i) =>
      `${i === 0 ? `M ${a.x * 12} ${a.y * 10} ` : ''}C ${b.x * 12} ${b.y * 10}, ${c.x * 12} ${c.y * 10}, ${d.x * 12} ${d.y * 10}`
  ).join(' ');

  const trailLength = 1000;
  const trailOffset = trailLength - pose.progress * trailLength;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 hidden lg:block"
    >
      <svg
        viewBox="0 0 1200 1000"
        preserveAspectRatio="none"
        className="h-full w-full opacity-55"
      >
        <defs>
          <linearGradient id="rocketEnergyTrail" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8064FF" stopOpacity="0.12" />
            <stop offset="55%" stopColor="#527BFF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#70C9FF" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        <path
          d={svgD}
          fill="none"
          stroke="rgba(112, 201, 255, 0.14)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
          vectorEffect="non-scaling-stroke"
        />

        <path
          d={svgD}
          fill="none"
          stroke="url(#rocketEnergyTrail)"
          strokeWidth="2.2"
          pathLength={trailLength}
          strokeDasharray={trailLength}
          strokeDashoffset={trailOffset}
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div
        style={{
          left: `${pose.x}%`,
          top: `${pose.y}%`,
          transform: `translate(-50%, -50%) rotate(${pose.angle}deg)`,
        }}
        className="absolute will-change-transform"
      >
        <svg
          viewBox="0 0 32 52"
          className="h-10 w-6 drop-shadow-[0_0_14px_rgba(112,201,255,0.75)]"
        >
          <path
            d="M16 36 L13 49 L16 44 L19 49 Z"
            fill="#70C9FF"
            opacity={0.35 + pose.progress * 0.65}
          />
          <path d="M10 27 L5 35 L11 34 Z" fill="#527BFF" />
          <path d="M22 27 L27 35 L21 34 Z" fill="#8064FF" />
          <path
            d="M16 4 C21 12, 22 22, 21 34 L11 34 C10 22, 11 12, 16 4 Z"
            fill="#0C1424"
            stroke="#E8EEFF"
            strokeWidth="1.5"
          />
          <circle
            cx="16"
            cy="18"
            r="3.2"
            fill="rgba(112, 201, 255, 0.25)"
            stroke="#70C9FF"
            strokeWidth="1.2"
          />
        </svg>
      </div>
    </div>
  );
}