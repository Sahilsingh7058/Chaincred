import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  baseA: number;
  phase: number;
  vx: number;
  vy: number;
}

export default function Starfield({ density = 220 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d", { alpha: true })!;
    let width = 0;
    let height = 0;
    let raf = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const stars: Star[] = [];

    const resize = () => {
      const parent = canvas.parentElement as HTMLElement;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // re-seed stars to fill space
      stars.length = 0;
      const count = Math.floor((width * height * density) / (1280 * 720));
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.6 + 0.4,
          baseA: 0.25 + Math.random() * 0.4,
          phase: Math.random() * Math.PI * 2,
          vx: (Math.random() - 0.5) * 0.06,
          vy: (Math.random() - 0.5) * 0.06,
        });
      }
    };

    const render = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      // subtle vignette
      const grad = ctx.createRadialGradient(width * 0.7, height * 0.2, 0, width * 0.7, height * 0.2, Math.max(width, height));
      grad.addColorStop(0, "rgba(0,0,0,0)");
      grad.addColorStop(1, "rgba(0,0,0,0.35)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      for (const s of stars) {
        // twinkle using sin wave
        const a = s.baseA + 0.35 * Math.sin(s.phase + t * 0.002 + s.x * 0.01);
        ctx.beginPath();
        ctx.fillStyle = `hsla(160, 90%, 60%, ${Math.max(0, Math.min(1, a))})`;
        ctx.shadowColor = "hsla(160, 90%, 60%, 0.7)";
        ctx.shadowBlur = 8;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // drift
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < -4) s.x = width + 4;
        if (s.x > width + 4) s.x = -4;
        if (s.y < -4) s.y = height + 4;
        if (s.y > height + 4) s.y = -4;
      }
      raf = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [density]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="absolute inset-0 -z-20 pointer-events-none"
    />
  );
}
