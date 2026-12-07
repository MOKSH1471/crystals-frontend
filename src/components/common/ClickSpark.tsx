import React, { useRef, useEffect, useCallback } from 'react';

interface Spark {
  x: number;
  y: number;
  angle: number;
  speed: number;
  size: number;
  opacity: number;
  color: string;
}

export interface ClickSparkProps {
  sparkColor?: string;
  sparkSize?: number;
  sparkRadius?: number;
  sparkCount?: number;
  duration?: number;
  extraScale?: number;
  children?: React.ReactNode;
}

export const ClickSpark: React.FC<ClickSparkProps> = ({
  sparkColor = '#D4AF37',
  sparkSize = 6,
  sparkRadius = 25,
  sparkCount = 8,
  duration = 450,
  children,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparksRef = useRef<Spark[]>([]);
  const startTimeRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const colors = [sparkColor, '#F5E6B8', '#B08D42', '#FFFFFF'];

  const draw = useCallback(
    (timestamp: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      sparksRef.current.forEach((spark) => {
        const currentDist = spark.speed * sparkRadius * progress;
        const currentX = spark.x + Math.cos(spark.angle) * currentDist;
        const currentY = spark.y + Math.sin(spark.angle) * currentDist;
        const currentOpacity = (1 - progress) * spark.opacity;
        const currentSize = spark.size * (1 - progress * 0.5);

        ctx.save();
        ctx.fillStyle = spark.color;
        ctx.globalAlpha = Math.max(0, currentOpacity);
        ctx.shadowColor = '#D4AF37';
        ctx.shadowBlur = 4;

        // Draw 4-point crystal sparkle star
        ctx.beginPath();
        ctx.arc(currentX, currentY, Math.max(0.5, currentSize / 2), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(draw);
      } else {
        sparksRef.current = [];
        startTimeRef.current = null;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    },
    [duration, sparkRadius]
  );

  const handleClick = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newSparks: Spark[] = Array.from({ length: sparkCount }).map((_, i) => ({
      x,
      y,
      angle: (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.5,
      speed: 0.6 + Math.random() * 0.8,
      size: sparkSize * (0.6 + Math.random() * 0.8),
      opacity: 0.9,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    sparksRef.current = newSparks;
    startTimeRef.current = null;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(draw);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div onClick={handleClick} style={{ position: 'relative', width: '100%', minHeight: '100%' }}>
      {children}
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 9999,
        }}
      />
    </div>
  );
};

export default ClickSpark;
