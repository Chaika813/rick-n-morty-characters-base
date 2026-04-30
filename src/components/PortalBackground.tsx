import { useEffect, useRef } from 'react';

export function PortalBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame: number;
    let time = 0;

    const stars: { x: number; y: number; r: number; opacity: number; speed: number }[] = [];

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function initStars() {
      stars.length = 0;
      if (!canvas) return;
      for (let i = 0; i < 120; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 2 + 0.5,
          opacity: Math.random() * 0.8 + 0.2,
          speed: Math.random() * 0.3 + 0.1,
        });
      }
    }

    function draw() {
      if (!canvas || !ctx) return;
      time += 0.008;

      const bg = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      bg.addColorStop(0, '#050510');
      bg.addColorStop(0.5, '#0a0a1f');
      bg.addColorStop(1, '#050510');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (const star of stars) {
        const twinkle = 0.5 + 0.5 * Math.sin(time * star.speed * 5 + star.x);
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${star.opacity * twinkle})`;
        ctx.fill();
      }

      drawPortal(ctx, canvas.width * 0.08, canvas.height * 0.5, 180, time, '#39ff14', '#00ffaa');
      drawPortal(ctx, canvas.width * 0.92, canvas.height * 0.15, 90, time + 2, '#b026ff', '#ff0080');
      drawPortal(ctx, canvas.width * 0.88, canvas.height * 0.82, 120, time + 4, '#0080ff', '#00ffff');
      drawPortal(ctx, canvas.width * 0.5, canvas.height * 0.04, 55, time + 1, '#f5b638', '#ff6600');

      for (let i = 0; i < 5; i++) {
        const bx = canvas.width * (0.1 + 0.15 * i + 0.03 * Math.sin(time + i * 1.3));
        const by = canvas.height * (0.15 + 0.08 * Math.sin(time * 0.7 + i * 2.1));
        const br = 4 + 2 * Math.sin(time + i);
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(57,255,20,${0.3 + 0.2 * Math.sin(time + i)})`;
        ctx.fill();
      }

      animFrame = requestAnimationFrame(draw);
    }

    function drawPortal(
      ctx: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      radius: number,
      t: number,
      color1: string,
      color2: string
    ) {
      const layers = 8;
      for (let i = layers; i >= 0; i--) {
        const r = (radius * i) / layers;
        const alpha = (1 - i / layers) * 0.5 + 0.05;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        grad.addColorStop(0, `${color1}${Math.floor(alpha * 255).toString(16).padStart(2, '0')}`);
        grad.addColorStop(0.6, `${color2}${Math.floor(alpha * 0.5 * 255).toString(16).padStart(2, '0')}`);
        grad.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      const rings = 3;
      for (let ri = 0; ri < rings; ri++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * (ri % 2 === 0 ? 1 : -1) * (0.5 + ri * 0.2));
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.7 + ri * 8, 0, Math.PI * 1.7);
        ctx.strokeStyle = ri === 0 ? color1 : color2;
        ctx.lineWidth = 2 - ri * 0.3;
        ctx.globalAlpha = 0.4;
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.restore();
      }
    }

    resize();
    initStars();
    draw();

    const handleResize = () => {
      resize();
      initStars();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: 0, pointerEvents: 'none' }}
    />
  );
}
