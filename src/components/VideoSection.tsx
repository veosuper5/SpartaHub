import { useEffect, useRef } from "react";

const CONFIG = {
  hue: 25,
  topThickness: 24,
  blurBase: 70,
  sideLength: 0.4,
  sweepSpeed: 0.04,
  cw: 1200,
  ch: 800,
  pw: 850,
  ph: 478,
};

function getIntensityAt(ratio: number, t: number) {
  const wave = Math.sin(ratio * 2.5 - t);
  return 0.1 + 0.9 * Math.pow(Math.max(0, (wave + 1) / 2), 2.2);
}

const VideoSection = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    canvas.width = CONFIG.cw;
    canvas.height = CONFIG.ch;

    let time = 0;
    let isVisible = true;
    let particles: { x: number; y: number; vx: number; vy: number; life: number; size: number; int: number }[] = [];

    const sx = (CONFIG.cw - CONFIG.pw) / 2;
    const sy = (CONFIG.ch - CONFIG.ph) / 2;

    function draw() {
      if (!isVisible) {
        rafRef.current = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, CONFIG.cw, CONFIG.ch);
      ctx.globalCompositeOperation = "lighter";
      time += CONFIG.sweepSpeed;

      // Atmospheric glow
      const peak = (Math.sin(time) + 1) / 2;
      const gx = sx + CONFIG.pw * peak;
      const g = ctx.createRadialGradient(gx, sy, 0, gx, sy, 280);
      g.addColorStop(0, `hsla(${CONFIG.hue}, 100%, 50%, 0.3)`);
      g.addColorStop(1, "transparent");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, CONFIG.cw, sy + 50);

      const sg = ctx.createLinearGradient(sx, sy, sx + CONFIG.pw, sy);
      for (let i = 0; i <= 1; i += 0.2) {
        sg.addColorStop(Math.min(i, 1), `hsla(${CONFIG.hue}, 100%, 50%, ${getIntensityAt(i, time)})`);
      }
      ctx.save();
      ctx.shadowBlur = CONFIG.blurBase;
      ctx.shadowColor = `hsla(${CONFIG.hue}, 100%, 50%, 0.4)`;
      ctx.beginPath();
      ctx.moveTo(sx, sy + CONFIG.ph * CONFIG.sideLength);
      ctx.lineTo(sx, sy);
      ctx.lineTo(sx + CONFIG.pw, sy);
      ctx.lineTo(sx + CONFIG.pw, sy + CONFIG.ph * CONFIG.sideLength);
      ctx.lineWidth = CONFIG.topThickness;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = sg;
      ctx.stroke();
      ctx.restore();

      for (let i = 0; i < 2; i++) {
        const r = Math.random();
        const li = getIntensityAt(r, time);
        if (li > 0.7 && Math.random() > 0.4) {
          particles.push({
            x: sx + CONFIG.pw * r, y: sy,
            vx: (Math.random() - 0.5) * 1.5, vy: -Math.random() * 2.5 - 0.5,
            life: 1, size: Math.random() * 1.5 + 0.5, int: li,
          });
        }
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy; p.life -= 0.012;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        ctx.fillStyle = `hsla(${CONFIG.hue}, 100%, 70%, ${p.life * p.int * 0.6})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    // IntersectionObserver to pause when off-screen
    const observer = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting; },
      { threshold: 0 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
    };
  }, []);

  const scaleW = (CONFIG.cw / CONFIG.pw) * 100;
  const scaleH = (CONFIG.ch / CONFIG.ph) * 100;

  return (
    <section ref={sectionRef} className="w-full flex justify-center items-center py-20 px-5">
      <div className="relative w-full max-w-[850px]" style={{ aspectRatio: "16 / 9" }}>
        <canvas
          ref={canvasRef}
          className="absolute pointer-events-none"
          style={{
            zIndex: 1,
            width: `${scaleW}%`,
            height: `${scaleH}%`,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />
        <div
          className="absolute inset-0 rounded-2xl flex justify-center items-center overflow-hidden"
          style={{
            zIndex: 10,
            background: "rgba(5, 5, 5, 0.9)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            boxShadow: "0 40px 120px rgba(0, 0, 0, 1)",
            willChange: "transform",
          }}
        >
          <span className="text-[1rem] font-extrabold uppercase tracking-[10px] select-none" style={{ color: "rgba(255,255,255,0.08)" }}>
            Video Player
          </span>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
