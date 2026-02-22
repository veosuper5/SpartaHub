import { useEffect, useRef } from "react";

const GridBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width: number, height: number;
    const spacing = 80;
    let dots: any[] = [];
    const numDots = 4;
    let animId: number;
    let isVisible = true;

    function wrap(val: number, min: number, max: number) {
      const range = max - min;
      return min + ((((val - min) % range) + range) % range);
    }

    function initDots() {
      dots = [];
      const numCols = Math.ceil(width / spacing) + 2;
      const numRows = Math.ceil(height / spacing) + 2;
      for (let i = 0; i < numDots; i++) {
        const isVertical = Math.random() > 0.5;
        dots.push({
          isVertical,
          timeOffset: Math.random() * Math.PI * 2,
          speed: 0.00015 + Math.random() * 0.0002,
          radius: 3.5,
          col: Math.floor(Math.random() * numCols),
          row: Math.floor(Math.random() * numRows),
          baseX: Math.random() * width,
          baseY: Math.random() * height,
          amplitude: Math.max(width, height) / 2 - 10,
        });
      }
    }

    function resize() {
      const rect = canvas!.parentElement?.getBoundingClientRect();
      width = canvas!.width = rect?.width || window.innerWidth;
      height = canvas!.height = rect?.height || window.innerHeight;
      initDots();
    }

    function draw(time: number) {
      if (!isVisible) {
        animId = requestAnimationFrame(draw);
        return;
      }
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const offsetX = (width % spacing) / 2;
      const offsetY = (height % spacing) / 2;
      const speedX = 0.03;
      const speedY = -0.03;
      const absScrollX = time * speedX;
      const absScrollY = time * speedY;
      const scrollX = ((absScrollX % spacing) + spacing) % spacing;
      const scrollY = ((absScrollY % spacing) + spacing) % spacing;

      ctx.beginPath();
      ctx.strokeStyle = "rgba(255, 120, 0, 0.45)";
      ctx.lineWidth = 1;
      const startX = offsetX + scrollX - spacing;
      const startY = offsetY + scrollY - spacing;
      for (let x = startX; x <= width + spacing; x += spacing) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = startY; y <= height + spacing; y += spacing) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      dots.forEach((dot) => {
        const osc = Math.sin(time * dot.speed + dot.timeOffset) * dot.amplitude;
        let drawX: number, drawY: number;
        if (dot.isVertical) {
          drawX = wrap(offsetX + dot.col * spacing + absScrollX, -spacing, width + spacing);
          drawY = wrap(dot.baseY + osc + absScrollY, -spacing, height + spacing);
        } else {
          drawX = wrap(dot.baseX + osc + absScrollX, -spacing, width + spacing);
          drawY = wrap(offsetY + dot.row * spacing + absScrollY, -spacing, height + spacing);
        }
        const fadeMargin = 120;
        const minDist = Math.min(drawX, width - drawX, drawY, height - drawY);
        const alpha = Math.max(0, Math.min(1, minDist / fadeMargin));
        if (alpha > 0.01) {
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.fillStyle = "#ffb347";
          ctx.shadowColor = "#ff6600";
          ctx.shadowBlur = 15 * alpha;
          ctx.arc(drawX, drawY, dot.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.globalAlpha = 1.0;
        }
      });

      animId = requestAnimationFrame(draw);
    }

    // IntersectionObserver to pause when off-screen
    const observer = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting; },
      { threshold: 0 }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    resize();
    animId = requestAnimationFrame(draw);
    window.addEventListener("resize", resize, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 z-0">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at center, transparent 30%, rgba(0,0,0,0.95) 100%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-50"
        style={{
          background: "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.25) 51%)",
          backgroundSize: "100% 4px",
        }}
      />
    </div>
  );
};

export default GridBackground;
