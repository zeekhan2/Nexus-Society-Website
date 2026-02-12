import { useEffect, useRef } from 'react';

export default function CircuitBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePos = useRef({ x: -1000, y: -1000 });
  const rafIdRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const spacing = 100;

    // Main animation loop
    const animate = () => {
      if (!ctx || !canvas) return;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const revealRadius = 280;
      const mx = mousePos.current.x;
      const my = mousePos.current.y;

      // Draw circuit patterns only near cursor
      for (let x = 0; x < canvas.width; x += spacing) {
        for (let y = 0; y < canvas.height; y += spacing) {
          // Calculate distance from cursor
          const dx = x - mx;
          const dy = y - my;
          const distance = Math.sqrt(dx * dx + dy * dy);

          // Only draw if within reveal radius
          if (distance > revealRadius) continue;

          // Calculate opacity based on distance (inverse - closer = brighter)
          const opacity = Math.max(0, 1 - (distance / revealRadius));

          // Draw diamond shape
          const diamondSize = 25;
          ctx.beginPath();
          ctx.moveTo(x, y - diamondSize);
          ctx.lineTo(x + diamondSize, y);
          ctx.lineTo(x, y + diamondSize);
          ctx.lineTo(x - diamondSize, y);
          ctx.closePath();
          ctx.strokeStyle = `rgba(167, 139, 250, ${opacity * 0.7})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          
          // Diamond glow
          ctx.strokeStyle = `rgba(167, 139, 250, ${opacity * 0.3})`;
          ctx.lineWidth = 3;
          ctx.stroke();

          // Hexagon patterns
          if ((x / spacing + y / spacing) % 3 === 0) {
            const hexSize = 20;
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
              const angle = (Math.PI / 3) * i;
              const hx = x + hexSize * Math.cos(angle);
              const hy = y + hexSize * Math.sin(angle);
              if (i === 0) ctx.moveTo(hx, hy);
              else ctx.lineTo(hx, hy);
            }
            ctx.closePath();
            ctx.strokeStyle = `rgba(167, 139, 250, ${opacity * 0.6})`;
            ctx.lineWidth = 1.5;
            ctx.stroke();
            
            // Glow
            ctx.strokeStyle = `rgba(167, 139, 250, ${opacity * 0.2})`;
            ctx.lineWidth = 3;
            ctx.stroke();
          }

          // Triangle patterns
          if ((x / spacing + y / spacing) % 4 === 0) {
            const triSize = 18;
            ctx.beginPath();
            ctx.moveTo(x, y - triSize);
            ctx.lineTo(x + triSize, y + triSize / 2);
            ctx.lineTo(x - triSize, y + triSize / 2);
            ctx.closePath();
            ctx.strokeStyle = `rgba(167, 139, 250, ${opacity * 0.5})`;
            ctx.lineWidth = 1.5;
            ctx.stroke();
            
            // Glow
            ctx.strokeStyle = `rgba(167, 139, 250, ${opacity * 0.25})`;
            ctx.lineWidth = 3;
            ctx.stroke();
          }

          // Connecting lines - horizontal
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + spacing, y);
          ctx.strokeStyle = `rgba(167, 139, 250, ${opacity * 0.5})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          
          // Line glow
          ctx.strokeStyle = `rgba(167, 139, 250, ${opacity * 0.2})`;
          ctx.lineWidth = 4;
          ctx.stroke();

          // Connecting lines - vertical
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, y + spacing);
          ctx.strokeStyle = `rgba(167, 139, 250, ${opacity * 0.5})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          
          // Line glow
          ctx.strokeStyle = `rgba(167, 139, 250, ${opacity * 0.2})`;
          ctx.lineWidth = 4;
          ctx.stroke();

          // Diagonal lines creating X pattern
          if ((x / spacing) % 2 === 0 && (y / spacing) % 2 === 0) {
            const crossSize = 15;
            ctx.beginPath();
            ctx.moveTo(x - crossSize, y - crossSize);
            ctx.lineTo(x + crossSize, y + crossSize);
            ctx.strokeStyle = `rgba(139, 92, 246, ${opacity * 0.4})`;
            ctx.lineWidth = 1.5;
            ctx.stroke();
            
            ctx.beginPath();
            ctx.moveTo(x + crossSize, y - crossSize);
            ctx.lineTo(x - crossSize, y + crossSize);
            ctx.strokeStyle = `rgba(139, 92, 246, ${opacity * 0.4})`;
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }

          // Star/asterisk patterns
          if ((x / spacing + y / spacing) % 5 === 0) {
            const starSize = 12;
            for (let i = 0; i < 8; i++) {
              const angle = (Math.PI / 4) * i;
              ctx.beginPath();
              ctx.moveTo(x, y);
              ctx.lineTo(
                x + starSize * Math.cos(angle),
                y + starSize * Math.sin(angle)
              );
              ctx.strokeStyle = `rgba(167, 139, 250, ${opacity * 0.4})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }

          // Plus signs
          if ((x / spacing + y / spacing) % 6 === 0) {
            const plusSize = 10;
            ctx.beginPath();
            ctx.moveTo(x - plusSize, y);
            ctx.lineTo(x + plusSize, y);
            ctx.moveTo(x, y - plusSize);
            ctx.lineTo(x, y + plusSize);
            ctx.strokeStyle = `rgba(167, 139, 250, ${opacity * 0.45})`;
            ctx.lineWidth = 1.5;
            ctx.stroke();
            
            // Glow
            ctx.strokeStyle = `rgba(167, 139, 250, ${opacity * 0.2})`;
            ctx.lineWidth = 3;
            ctx.stroke();
          }

          // Concentric circles
          if ((x / spacing) % 3 === 0 && (y / spacing) % 3 === 0) {
            [8, 16].forEach((radius) => {
              ctx.beginPath();
              ctx.arc(x, y, radius, 0, Math.PI * 2);
              ctx.strokeStyle = `rgba(167, 139, 250, ${opacity * 0.35})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            });
          }
        }
      }

      rafIdRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    document.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    rafIdRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1]"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
