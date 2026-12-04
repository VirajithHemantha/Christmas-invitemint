import { useEffect, useRef } from 'react';

type Flake = { x: number; y: number; r: number; vy: number; sway: number; phase: number; gold: boolean; a: number };

/** Soft snow with a few twinkling gold glints. Fixed, non-interactive. */
export default function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, dpr = 1, raf = 0;
    let flakes: Flake[] = [];

    const make = (anywhere: boolean): Flake => {
      const gold = Math.random() < 0.05;
      const r = gold ? 0.8 + Math.random() * 1.4 : 0.8 + Math.random() * 2.6;
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -10,
        r,
        vy: (0.25 + r * 0.22) * (reduced ? 0.4 : 1),
        sway: 0.3 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        gold,
        a: 0.25 + Math.random() * 0.45,
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(110, (w * h) / 11000) * (reduced ? 0.4 : 1));
      flakes = Array.from({ length: count }, () => make(true));
    };

    let t = 0;
    const draw = () => {
      t += 0.016;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.vy;
        f.x += Math.sin(t * f.sway + f.phase) * 0.35;
        if (f.y > h + 10) Object.assign(f, make(false));
        if (f.gold) {
          const tw = 0.5 + 0.5 * Math.sin(t * 3 + f.phase);
          ctx.fillStyle = `rgba(255, 214, 120, ${0.35 + tw * 0.65})`;
          ctx.shadowColor = 'rgba(255, 200, 90, 0.9)';
          ctx.shadowBlur = 8;
        } else {
          ctx.fillStyle = `rgba(255, 250, 240, ${f.a})`;
          ctx.shadowColor = 'rgba(255,255,255,0.6)';
          ctx.shadowBlur = f.r > 2.6 ? 10 : 0;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-30 h-full w-full" />;
}
