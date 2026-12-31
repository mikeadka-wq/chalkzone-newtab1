import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { chalkAudio } from '../utils/chalkAudio';

export interface ChalkCanvasHandle {
  spawnBurst: (x: number, y: number, color?: string, count?: number, spread?: number) => void;
  spawnPortalRingBurst: (x: number, y: number, radius: number, color?: string) => void;
  clearDrawings: () => void;
}

interface ChalkCanvasProps {
  chalkColor: string;
  drawMode: 'chalk' | 'eraser';
  interactiveDraw: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
  kind: 'dust' | 'spark';
}

interface AmbientMote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
}

export const ChalkCanvas = forwardRef<ChalkCanvasHandle, ChalkCanvasProps>(
  ({ chalkColor, drawMode, interactiveDraw }, ref) => {
    const drawCanvasRef = useRef<HTMLCanvasElement | null>(null);
    const fxCanvasRef = useRef<HTMLCanvasElement | null>(null);
    const particlesRef = useRef<Particle[]>([]);
    const motesRef = useRef<AmbientMote[]>([]);
    const isPointerDownRef = useRef(false);
    const lastPosRef = useRef<{ x: number; y: number } | null>(null);
    const lastSoundRef = useRef(0);
    const propsRef = useRef({ chalkColor, drawMode, interactiveDraw });
    propsRef.current = { chalkColor, drawMode, interactiveDraw };

    const spawnBurst = (
      x: number,
      y: number,
      color = '#38bdf8',
      count = 16,
      spread = 2.8
    ) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.4 + Math.random() * 1.1) * spread;
        const isSpark = i % 3 === 0;
        particlesRef.current.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (isSpark ? 0.8 : -0.25),
          size: isSpark ? 1.8 + Math.random() * 2.2 : 2.2 + Math.random() * 4.2,
          alpha: isSpark ? 0.95 : 0.55,
          life: 0,
          maxLife: isSpark ? 28 + Math.random() * 20 : 38 + Math.random() * 34,
          color: i % 4 === 0 ? '#f5f2ea' : color,
          kind: isSpark ? 'spark' : 'dust',
        });
      }
      if (particlesRef.current.length > 360) {
        particlesRef.current.splice(0, particlesRef.current.length - 360);
      }
    };

    const spawnPortalRingBurst = (x: number, y: number, radius: number, color = '#38bdf8') => {
      const steps = 40;
      for (let i = 0; i < steps; i++) {
        const theta = (i / steps) * Math.PI * 2;
        const px = x + Math.cos(theta) * radius;
        const py = y + Math.sin(theta) * radius;
        const outSpeed = 1.4 + Math.random() * 2.5;
        particlesRef.current.push({
          x: px,
          y: py,
          vx: Math.cos(theta) * outSpeed,
          vy: Math.sin(theta) * outSpeed,
          size: 2 + Math.random() * 3.8,
          alpha: 0.9,
          life: 0,
          maxLife: 34 + Math.random() * 28,
          color: i % 3 === 0 ? '#f5f2ea' : color,
          kind: i % 2 === 0 ? 'spark' : 'dust',
        });
      }
    };

    const clearDrawings = () => {
      const canvas = drawCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      chalkAudio.playErase();
      spawnBurst(window.innerWidth * 0.5, window.innerHeight * 0.5, '#f5f2ea', 36, 4.2);
    };

    useImperativeHandle(ref, () => ({
      spawnBurst,
      spawnPortalRingBurst,
      clearDrawings,
    }));

    useEffect(() => {
      const drawCanvas = drawCanvasRef.current;
      const fxCanvas = fxCanvasRef.current;
      if (!drawCanvas || !fxCanvas) return;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = window.innerWidth;
        const h = window.innerHeight;

        // Preserve existing drawings on resize
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = drawCanvas.width;
        tempCanvas.height = drawCanvas.height;
        const tempCtx = tempCanvas.getContext('2d');
        if (tempCtx && drawCanvas.width > 0 && drawCanvas.height > 0) {
          tempCtx.drawImage(drawCanvas, 0, 0);
        }

        drawCanvas.width = Math.floor(w * dpr);
        drawCanvas.height = Math.floor(h * dpr);
        drawCanvas.style.width = `${w}px`;
        drawCanvas.style.height = `${h}px`;
        const dCtx = drawCanvas.getContext('2d');
        if (dCtx) {
          dCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          if (tempCanvas.width > 0 && tempCanvas.height > 0) {
            dCtx.drawImage(tempCanvas, 0, 0, tempCanvas.width / dpr, tempCanvas.height / dpr);
          }
        }

        fxCanvas.width = Math.floor(w * dpr);
        fxCanvas.height = Math.floor(h * dpr);
        fxCanvas.style.width = `${w}px`;
        fxCanvas.style.height = `${h}px`;
        const fCtx = fxCanvas.getContext('2d');
        if (fCtx) {
          fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        // Initialize drifting chalk dust motes
        if (motesRef.current.length === 0) {
          for (let i = 0; i < 34; i++) {
            motesRef.current.push({
              x: Math.random() * w,
              y: Math.random() * h,
              r: 0.9 + Math.random() * 1.9,
              vx: (Math.random() - 0.5) * 0.22,
              vy: -0.08 - Math.random() * 0.2,
              alpha: 0.08 + Math.random() * 0.16,
            });
          }
        }
      };

      resize();
      window.addEventListener('resize', resize);

      let rafId = 0;
      const fxCtx = fxCanvas.getContext('2d');
      const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      const render = () => {
        if (!fxCtx) return;
        const w = window.innerWidth;
        const h = window.innerHeight;
        fxCtx.clearRect(0, 0, w, h);

        // Ambient floating chalk dust
        if (!prefersReduced) {
          for (const m of motesRef.current) {
            m.x += m.vx;
            m.y += m.vy;
            if (m.y < -8) {
              m.y = h + 8;
              m.x = Math.random() * w;
            }
            if (m.x < -8) m.x = w + 8;
            if (m.x > w + 8) m.x = -8;
            fxCtx.fillStyle = `rgba(245, 242, 234, ${m.alpha})`;
            fxCtx.beginPath();
            fxCtx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
            fxCtx.fill();
          }
        }

        // Magic chalk burst particles
        const next: Particle[] = [];
        for (const p of particlesRef.current) {
          p.life += 1;
          if (p.life >= p.maxLife) continue;
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.955;
          p.vy = p.kind === 'dust' ? p.vy * 0.96 + 0.025 : p.vy * 0.94 - 0.015;
          const progress = p.life / p.maxLife;
          const alpha = p.alpha * (1 - progress);

          fxCtx.save();
          fxCtx.globalAlpha = Math.max(0, alpha);
          fxCtx.fillStyle = p.color;
          if (p.kind === 'spark') {
            fxCtx.shadowColor = p.color;
            fxCtx.shadowBlur = 10;
            const r = p.size * (1 - progress * 0.45);
            fxCtx.beginPath();
            fxCtx.moveTo(p.x, p.y - r * 1.6);
            fxCtx.lineTo(p.x + r * 0.65, p.y);
            fxCtx.lineTo(p.x, p.y + r * 1.6);
            fxCtx.lineTo(p.x - r * 0.65, p.y);
            fxCtx.closePath();
            fxCtx.fill();
          } else {
            fxCtx.beginPath();
            fxCtx.arc(p.x, p.y, p.size * (1 + progress * 0.55), 0, Math.PI * 2);
            fxCtx.fill();
          }
          fxCtx.restore();
          next.push(p);
        }
        particlesRef.current = next;

        rafId = window.requestAnimationFrame(render);
      };

      rafId = window.requestAnimationFrame(render);

      return () => {
        window.removeEventListener('resize', resize);
        window.cancelAnimationFrame(rafId);
      };
    }, []);

    // Rough chalkboard stroke helper
    const strokeChalkLine = (x1: number, y1: number, x2: number, y2: number) => {
      const canvas = drawCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const { chalkColor: color, drawMode: mode } = propsRef.current;

      if (mode === 'eraser') {
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.lineCap = 'round';
        ctx.lineWidth = 42;
        ctx.strokeStyle = 'rgba(0,0,0,1)';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
        return;
      }

      const dist = Math.hypot(x2 - x1, y2 - y1);
      const steps = Math.max(1, Math.ceil(dist / 2.6));

      ctx.save();
      ctx.fillStyle = color;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const px = x1 + (x2 - x1) * t;
        const py = y1 + (y2 - y1) * t;
        // Core chalk mark
        ctx.globalAlpha = 0.72 + Math.random() * 0.2;
        ctx.beginPath();
        ctx.arc(px + (Math.random() - 0.5) * 1.6, py + (Math.random() - 0.5) * 1.6, 2.2 + Math.random() * 1.4, 0, Math.PI * 2);
        ctx.fill();

        // Dusty edge speckles
        for (let s = 0; s < 3; s++) {
          ctx.globalAlpha = 0.16 + Math.random() * 0.25;
          ctx.beginPath();
          ctx.arc(px + (Math.random() - 0.5) * 8, py + (Math.random() - 0.5) * 8, 0.7 + Math.random() * 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      if (Math.random() > 0.55) {
        spawnBurst(x2, y2, color, 2, 1.3);
      }

      const now = performance.now();
      if (now - lastSoundRef.current > 85) {
        lastSoundRef.current = now;
        chalkAudio.playScratch(0.6);
      }
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!propsRef.current.interactiveDraw) return;
      isPointerDownRef.current = true;
      lastPosRef.current = { x: e.clientX, y: e.clientY };
      e.currentTarget.setPointerCapture(e.pointerId);
      strokeChalkLine(e.clientX, e.clientY, e.clientX + 0.5, e.clientY + 0.5);
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!isPointerDownRef.current || !lastPosRef.current || !propsRef.current.interactiveDraw) return;
      strokeChalkLine(lastPosRef.current.x, lastPosRef.current.y, e.clientX, e.clientY);
      lastPosRef.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = () => {
      isPointerDownRef.current = false;
      lastPosRef.current = null;
    };

    return (
      <>
        <canvas
          ref={drawCanvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`fixed inset-0 z-10 touch-none ${
            interactiveDraw
              ? drawMode === 'eraser'
                ? 'cursor-cell pointer-events-auto'
                : 'cursor-crosshair pointer-events-auto'
              : 'pointer-events-none'
          }`}
          aria-label="Kanvas papan tulis untuk menggambar kapur bebas"
        />
        <canvas
          ref={fxCanvasRef}
          className="fixed inset-0 z-30 pointer-events-none"
          aria-hidden="true"
        />
      </>
    );
  }
);

ChalkCanvas.displayName = 'ChalkCanvas';
