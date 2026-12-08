import { useEffect, useRef } from 'react';

export default function BackgroundGL() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = mediaQuery.matches;
    let animationFrameId = null;

    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.00008 - Math.random() * 0.00016,
      alpha: 0.12 + Math.random() * 0.2,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (animate) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        if (animate) {
          p.x = (p.x + p.vx + 1) % 1;
          p.y = (p.y + p.vy + 1) % 1;
        }
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(194, 136, 74, ${p.alpha})`;
        ctx.fill();
      }

      if (animate && !document.hidden) {
        animationFrameId = window.requestAnimationFrame(() => drawFrame(true));
      }
    };

    resize();
    if (reducedMotion) {
      drawFrame(false);
    } else {
      drawFrame(true);
    }

    const handleResize = () => {
      resize();
      if (reducedMotion) drawFrame(false);
    };

    const handleVisibility = () => {
      if (document.hidden && animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      } else if (!document.hidden && !reducedMotion && !animationFrameId) {
        drawFrame(true);
      }
    };

    const handleMotionChange = (e) => {
      reducedMotion = e.matches;
      if (reducedMotion && animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
        drawFrame(false);
      } else if (!reducedMotion && !animationFrameId) {
        drawFrame(true);
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    mediaQuery.addEventListener('change', handleMotionChange);

    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      mediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
