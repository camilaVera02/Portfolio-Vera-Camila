import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  depth: number;
  tint: 'ice' | 'star' | 'violet';
}

export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let pointerX = 0;
    let pointerY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(Math.floor((width * height) / 12000), 130);
      stars = Array.from({ length: count }, () => {
        const r = Math.random();
        const tint: Star['tint'] =
          r > 0.86 ? 'violet' : r > 0.62 ? 'ice' : 'star';
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.4 + 0.35,
          alpha: Math.random() * 0.55 + 0.14,
          depth: Math.random() * 0.85 + 0.2,
          tint,
        };
      });
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / width - 0.5) * 26;
      pointerY = (e.clientY / height - 0.5) * 26;
    };

    const colorFor = (tint: Star['tint'], alpha: number) => {
      if (tint === 'ice') return `rgba(112, 201, 255, ${alpha})`;
      if (tint === 'violet') return `rgba(128, 100, 255, ${alpha})`;
      return `rgba(232, 238, 255, ${alpha})`;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Nebulosas ambientales sutiles (sin saturar)
      const g1 = ctx.createRadialGradient(
        width * 0.78,
        height * 0.18,
        10,
        width * 0.78,
        height * 0.18,
        Math.max(width, height) * 0.45
      );
      g1.addColorStop(0, 'rgba(82, 123, 255, 0.09)');
      g1.addColorStop(0.55, 'rgba(128, 100, 255, 0.04)');
      g1.addColorStop(1, 'rgba(3, 6, 17, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * 0.16,
        height * 0.68,
        10,
        width * 0.16,
        height * 0.68,
        Math.max(width, height) * 0.38
      );
      g2.addColorStop(0, 'rgba(128, 100, 255, 0.06)');
      g2.addColorStop(1, 'rgba(3, 6, 17, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      if (!reducedMotion) {
        currentX += (pointerX - currentX) * 0.045;
        currentY += (pointerY - currentY) * 0.045;
      }

      const scrollOffset = reducedMotion ? 0 : window.scrollY * 0.05;

      for (const star of stars) {
        const px = star.x + currentX * star.depth;
        const py =
          (((star.y - scrollOffset * star.depth) % height) + height) % height +
          currentY * star.depth * 0.35;

        ctx.beginPath();
        ctx.arc(px, py, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = colorFor(star.tint, star.alpha);
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    resize();
    draw();

    window.addEventListener('resize', resize);
    if (!reducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('scroll', draw, { passive: true });
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', draw);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
}