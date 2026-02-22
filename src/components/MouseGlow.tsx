import { useEffect, useRef } from "react";

const MouseGlow = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    let mx = 0, my = 0;

    const handler = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };

    const update = () => {
      if (ref.current) {
        ref.current.style.transform = `translate3d(${mx - 150}px, ${my - 150}px, 0)`;
      }
      rafId = requestAnimationFrame(update);
    };

    window.addEventListener("mousemove", handler, { passive: true });
    rafId = requestAnimationFrame(update);

    return () => {
      window.removeEventListener("mousemove", handler);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed top-0 left-0 z-50"
      style={{
        width: 300,
        height: 300,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,120,0,0.15) 0%, transparent 70%)",
        willChange: "transform",
      }}
    />
  );
};

export default MouseGlow;
