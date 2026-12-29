import React, { useEffect, useRef, useState } from 'react';

const CODE_SNIPPETS: readonly string[] = [
  'const',
  'build()',
  '<div>',
  'AZORA',
  'function',
  '=>',
  '{ }',
  'npm run',
  'deploy',
  'return',
  '<section>',
  'useState',
  'async',
  'export',
  'await',
  'import',
  'render()',
  'interface',
  '</>',
];

// Strict 3-color palette (Primary Blue tones & Soft White only — zero red or 4th colors)
const TOKEN_COLORS: readonly string[] = [
  '59, 130, 246', // #3B82F6 Primary Blue
  '37, 99, 235',  // #2563EB Deep Primary Blue
  '96, 165, 250', // #60A5FA Soft Sky Blue
  '248, 250, 252', // #F8FAFC Soft White
];

interface StreamItem {
  text: string;
  colorRgb: string;
  alpha: number;
  offsetY: number;
}

interface CodeColumn {
  x: number;
  y: number;
  speed: number; // px per second (calm & unobtrusive)
  items: StreamItem[];
  streamHeight: number;
}

function randomFrom<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function createColumn(x: number, viewportHeight: number, fontSize: number): CodeColumn {
  const itemCount = 5 + Math.floor(Math.random() * 3); // 5–7 snippets per column
  const lineGap = Math.round(fontSize * 2.5);
  const items: StreamItem[] = [];

  for (let i = 0; i < itemCount; i += 1) {
    // Lead snippet slightly clearer (<= 0.34), trailing snippets softer (0.12–0.24)
    const isLead = i === itemCount - 1;
    const isWhite = Math.random() < 0.22;
    const colorRgb = isWhite ? TOKEN_COLORS[3] : TOKEN_COLORS[Math.floor(Math.random() * 3)];
    const alpha = isLead
      ? isWhite
        ? 0.28
        : 0.34
      : 0.12 + (i / itemCount) * 0.14;

    items.push({
      text: randomFrom(CODE_SNIPPETS),
      colorRgb,
      alpha: Number(alpha.toFixed(2)),
      offsetY: i * lineGap,
    });
  }

  const streamHeight = itemCount * lineGap;
  return {
    x,
    y: Math.random() * (viewportHeight + streamHeight) - streamHeight,
    speed: 22 + Math.random() * 24, // calm 22–46 px/s
    items,
    streamHeight,
  };
}

export const FallingCodeCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let mq: MediaQueryList | null = null;
    const handleMotionChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };

    try {
      mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      setReducedMotion(mq.matches);
      mq.addEventListener('change', handleMotionChange);
    } catch {
      // ignore matchMedia errors
    }

    return () => {
      if (mq) {
        mq.removeEventListener('change', handleMotionChange);
      }
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let rafId: number | null = null;
    let lastTime = 0;
    let width = 0;
    let height = 0;
    let fontSize = 12;
    let columns: CodeColumn[] = [];

    const setupCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      fontSize = width < 480 ? 11.5 : 13;
      const colSpacing = width < 480 ? 82 : 96;
      // Cap column count cleanly based on viewport width
      const colCount = Math.min(Math.max(4, Math.floor(width / colSpacing)), 18);
      const horizontalMargin = Math.max(12, (width - colCount * colSpacing) / 2 + 8);

      columns = Array.from({ length: colCount }, (_, idx) =>
        createColumn(horizontalMargin + idx * colSpacing, height, fontSize)
      );
    };

    const drawFrame = (now: number) => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      ctx.font = `500 ${fontSize}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textBaseline = 'top';
      ctx.textAlign = 'left';
      ctx.direction = 'ltr';

      for (let i = 0; i < columns.length; i += 1) {
        const col = columns[i];
        col.y += col.speed * dt;

        if (col.y > height + 24) {
          col.y = -col.streamHeight - Math.random() * 140;
          col.speed = 22 + Math.random() * 24;
          for (let j = 0; j < col.items.length; j += 1) {
            col.items[j].text = randomFrom(CODE_SNIPPETS);
          }
        }

        for (let j = 0; j < col.items.length; j += 1) {
          const item = col.items[j];
          const drawY = col.y + item.offsetY;
          if (drawY < -24 || drawY > height + 24) continue;

          ctx.fillStyle = `rgba(${item.colorRgb}, ${item.alpha})`;
          ctx.fillText(item.text, col.x, drawY);
        }
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    const startLoop = () => {
      if (rafId !== null || document.hidden) return;
      lastTime = 0;
      rafId = window.requestAnimationFrame(drawFrame);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const handleResize = () => {
      setupCanvas();
    };

    setupCanvas();
    startLoop();

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      stopLoop();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      data-falling-code-canvas="true"
      aria-hidden="true"
      dir="ltr"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
    />
  );
};
