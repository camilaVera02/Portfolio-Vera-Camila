import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  depth: number;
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

      const count = Math.min(Math.floor((width * height) / 14000), 110);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.35 + 0.35,
        alpha: Math.random() * 0.55 + 0.15,
        depth: Math.random() * 0.8 + 0.2,
      }));
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / width - 0.5) * 24;
      pointerY = (e.clientY / height - 0.5) * 24;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        currentX += (pointerX - currentX) * 0.04;
        currentY += (pointerY - currentY) * 0.04;
      }

      const scrollOffset = reducedMotion ? 0 : window.scrollY * 0.06;

      for (const star of stars) {
        const px = star.x + currentX * star.depth;
        const py =
          ((star.y - scrollOffset * star.depth) % height + height) % height +
          currentY * star.depth * 0.4;

        ctx.beginPath();
        ctx.arc(px, py, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(234, 241, 255, ${star.alpha})`;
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
      className="pointer-events-none fixed inset-0 z-0 opacity-80"
    />
  );
}