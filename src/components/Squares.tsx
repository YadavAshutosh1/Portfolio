import React, { useRef, useEffect, useCallback } from 'react';

interface SquaresProps {
  className?: string;
  squareSize?: number;
  borderColor?: string;
  hoverFillColor?: string;
  fadeDuration?: number;
}

const Squares: React.FC<SquaresProps> = ({
  className = '',
  squareSize = 40,
  borderColor = 'rgba(255, 255, 255, 0.03)',
  hoverFillColor = 'rgba(125, 190, 255, 0.06)', // Subtle techy blue glow
  fadeDuration = 1200
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const squaresRef = useRef<Map<string, { x: number; y: number; time: number; opacity: number }>>(new Map());
  const animationRef = useRef<number>();

  const drawGrid = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      ctx.clearRect(0, 0, width, height);

      // Determine colors based on current theme
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const currentBorderColor = isLight ? 'rgba(0, 0, 0, 0.04)' : 'rgba(255, 255, 255, 0.03)';
      const currentHoverColor = isLight ? 'rgba(0, 0, 0, 0.05)' : 'rgba(125, 190, 255, 0.06)';

      // Draw active squares
      const now = Date.now();
      squaresRef.current.forEach((sq, key) => {
        const elapsed = now - sq.time;
        if (elapsed > fadeDuration) {
          squaresRef.current.delete(key);
          return;
        }

        const opacity = Math.max(0, 1 - Math.pow(elapsed / fadeDuration, 1.5)) * sq.opacity;
        ctx.fillStyle = currentHoverColor;
        ctx.globalAlpha = opacity;
        ctx.fillRect(sq.x, sq.y, squareSize, squareSize);
      });

      // Draw grid lines
      ctx.globalAlpha = 1;
      ctx.strokeStyle = currentBorderColor;
      ctx.lineWidth = 1;
      ctx.beginPath();

      for (let x = 0; x < width; x += squareSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += squareSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();
    },
    [squareSize, fadeDuration]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    
    // Handle high DPI displays
    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const col = Math.floor(x / squareSize);
      const row = Math.floor(y / squareSize);
      const key = `${col},${row}`;
      
      squaresRef.current.set(key, {
        x: col * squareSize,
        y: row * squareSize,
        time: Date.now(),
        opacity: 1
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      drawGrid(ctx, width, height);
      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [drawGrid, squareSize]);

  return (
    <canvas
      ref={canvasRef}
      className={`squares-canvas ${className}`}
      style={{
        position: 'fixed',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: '2000px', /* Matches .app max-width */
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0
      }}
    />
  );
};

export default Squares;
