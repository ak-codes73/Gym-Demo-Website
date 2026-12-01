import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export function BeforeAfterSlider({ beforeSrc, afterSrc, name }) {
  const containerRef = useRef(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updatePosition = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  const handlePointerDown = (e) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      role="slider"
      tabIndex={0}
      aria-label={`Before and after comparison for ${name}`}
      aria-valuemin={4}
      aria-valuemax={96}
      aria-valuenow={Math.round(position)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setPosition((p) => Math.max(4, p - 4));
        if (e.key === 'ArrowRight') setPosition((p) => Math.min(96, p + 4));
      }}
      className="relative aspect-[4/5] w-full select-none overflow-hidden rounded-2xl border border-white/10 bg-[#121214] cursor-ew-resize touch-none"
    >
      {/* After Image (base layer) */}
      <img
        src={afterSrc}
        alt={`${name} after transformation`}
        className="absolute inset-0 h-full w-full object-cover pointer-events-none"
      />
      <span className="absolute top-4 right-4 z-10 rounded-full bg-[#C6FF00] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#0A0A0B]">
        After
      </span>

      {/* Before Image (clipped layer) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt={`${name} before transformation`}
          className="h-full w-full object-cover grayscale contrast-110"
        />
        <span className="absolute top-4 left-4 rounded-full bg-black/75 border border-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#F5F5F5]">
          Before
        </span>
      </div>

      {/* Divider Line & Handle */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 z-20 w-0.5 bg-[#C6FF00] shadow-[0_0_16px_rgba(198,255,0,0.7)] pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#C6FF00] text-[#0A0A0B] shadow-lg">
          <MoveHorizontal className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
