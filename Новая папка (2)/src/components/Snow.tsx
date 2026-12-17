import { useEffect, useRef } from "react";

type Flake = { x: number; y: number; r: number; vy: number; ph: number; sw: number; a: number };

export function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let flakes: Flake[] = [];
    let raf = 0;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const make = (initial: boolean): Flake => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : -10,
      r: 0.6 + Math.pow(Math.random(), 2.2) * 2.6,
      vy: 0.25 + Math.random() * 0.7,
      ph: Math.random() * Math.PI * 2,
      sw: 0.3 + Math.random() * 0.8,
      a: 0.35 + Math.random() * 0.55,
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(110, Math.max(28, (w * h) / 12000)));
      flakes = Array.from({ length: count }, () => make(true));
    };

    let t = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      t += 0.01;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.vy * (0.6 + f.r * 0.25);
        f.x += Math.sin(t * f.sw + f.ph) * 0.35;
        if (f.y > h + 8) Object.assign(f, make(false));
        if (f.x < -10) f.x = w + 10;
        if (f.x > w + 10) f.x = -10;
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${f.a})`;
        if (f.r > 1.9) {
          ctx.shadowColor = "rgba(255,255,255,0.8)";
          ctx.shadowBlur = 4;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(canvas);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="snow-canvas" aria-hidden="true" />;
}
