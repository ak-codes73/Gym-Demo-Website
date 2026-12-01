import { useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Card({
  children,
  className = '',
  tilt = true,
  glow = true,
  glowColor = 'rgba(198, 255, 0, 0.14)',
  ...props
}) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('');
  const [mousePos, setMousePos] = useState({ x: 50, y: 50, active: false });
  const prefersReduced = useReducedMotion();

  const handleMouseMove = (e) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xPct = (x / rect.width) * 100;
    const yPct = (y / rect.height) * 100;

    if (glow) {
      setMousePos({ x: xPct, y: yPct, active: true });
    }

    if (tilt) {
      const rotateY = ((x / rect.width) - 0.5) * 10;
      const rotateX = ((y / rect.height) - 0.5) * -10;
      setTransform(`perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`);
    }
  };

  const handleMouseLeave = () => {
    setTransform('');
    setMousePos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transform || undefined,
        transition: transform ? 'transform 0.08s ease-out' : 'transform 0.35s ease-out',
      }}
      className={`relative overflow-hidden rounded-2xl bg-[#121214] border border-white/[0.08] ${className}`}
      {...props}
    >
      {glow && !prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: mousePos.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${mousePos.x}% ${mousePos.y}%, ${glowColor}, transparent 60%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
