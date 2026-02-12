import { useEffect, useRef } from "react";

export default function CircuitCursorGlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const patternCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const mousePos = useRef({ x: -1000, y: -1000 });
  const targetPos = useRef({ x: -1000, y: -1000 });
  const animationFrameId = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    // Create pattern on a separate canvas (only once)
    if (!patternCanvasRef.current) {
      const patternCanvas = document.createElement('canvas');
      const width = canvas.width;
      const height = canvas.height;
      patternCanvas.width = width;
      patternCanvas.height = height;
      const patternCtx = patternCanvas.getContext('2d');
      
      if (patternCtx) {
        // Fill with base color
        patternCtx.fillStyle = '#0A0A0F';
        patternCtx.fillRect(0, 0, width, height);
        
        // Draw clean circuit pattern - NO GLOW, NO SHADOW
        const gridSize = 40;
        const dotRadius = 1.5;
        
        // Set up clean line style - NO SHADOWS
        patternCtx.strokeStyle = '#A78BFA';
        patternCtx.lineWidth = 1;
        patternCtx.shadowBlur = 0;
        
        // Draw grid nodes - clean, no glow
        for (let x = 0; x < width; x += gridSize) {
          for (let y = 0; y < height; y += gridSize) {
            // Draw clean dot - no glow
            patternCtx.beginPath();
            patternCtx.arc(x, y, dotRadius, 0, Math.PI * 2);
            patternCtx.fillStyle = '#A78BFA';
            patternCtx.fill();
            
            // Random connections - clean lines
            if (Math.random() > 0.7 && x + gridSize < width) {
              patternCtx.beginPath();
              patternCtx.moveTo(x, y);
              patternCtx.lineTo(x + gridSize, y);
              patternCtx.stroke();
            }
            if (Math.random() > 0.7 && y + gridSize < height) {
              patternCtx.beginPath();
              patternCtx.moveTo(x, y);
              patternCtx.lineTo(x, y + gridSize);
              patternCtx.stroke();
            }
          }
        }
        
        // Draw random diagonal circuit traces - clean lines
        for (let i = 0; i < 15; i++) {
          const startX = Math.random() * width;
          const startY = Math.random() * height;
          const endX = startX + (Math.random() - 0.5) * 200;
          const endY = startY + (Math.random() - 0.5) * 200;
          
          patternCtx.beginPath();
          patternCtx.moveTo(startX, startY);
          patternCtx.lineTo(endX, endY);
          patternCtx.strokeStyle = '#8B5CF6';
          patternCtx.stroke();
        }
        
        patternCanvasRef.current = patternCanvas;
      }
    }

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Mouse move handler with smooth interpolation
    const handleMouseMove = (e: MouseEvent) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Animation loop
    const animate = () => {
      // Smooth cursor interpolation (300ms ease-out approximation)
      const easeOutFactor = 0.15;
      mousePos.current.x += (targetPos.current.x - mousePos.current.x) * easeOutFactor;
      mousePos.current.y += (targetPos.current.y - mousePos.current.y) * easeOutFactor;

      // Clear canvas with solid background
      ctx.fillStyle = "#0A0A0F";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw clean circuit lines directly at cursor position - NO CIRCLE
      const x = mousePos.current.x;
      const y = mousePos.current.y;
      
      // Draw a small crosshair pattern at exact cursor position
      ctx.strokeStyle = '#A78BFA';
      ctx.lineWidth = 1;
      
      // Horizontal line
      ctx.beginPath();
      ctx.moveTo(x - 15, y);
      ctx.lineTo(x + 15, y);
      ctx.stroke();
      
      // Vertical line
      ctx.beginPath();
      ctx.moveTo(x, y - 15);
      ctx.lineTo(x, y + 15);
      ctx.stroke();
      
      // Small diagonal lines
      ctx.beginPath();
      ctx.moveTo(x - 10, y - 10);
      ctx.lineTo(x - 5, y - 5);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(x + 10, y - 10);
      ctx.lineTo(x + 5, y - 5);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(x - 10, y + 10);
      ctx.lineTo(x - 5, y + 5);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(x + 10, y + 10);
      ctx.lineTo(x + 5, y + 5);
      ctx.stroke();
      
      // Center dot
      ctx.fillStyle = '#A78BFA';
      ctx.beginPath();
      ctx.arc(x, y, 1.5, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ cursor: 'default' }}
    />
  );
}