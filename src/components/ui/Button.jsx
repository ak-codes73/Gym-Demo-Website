import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  magnetic = true,
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  ...props
}) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const prefersReduced = useReducedMotion();

  const handleMouseMove = (e) => {
    if (!magnetic || prefersReduced || disabled || !ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * 0.22;
    const y = (e.clientY - (top + height / 2)) * 0.22;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const variants = {
    primary:
      'bg-[#C6FF00] text-[#0A0A0B] font-bold hover:shadow-[0_0_28px_rgba(198,255,0,0.55)] hover:bg-[#d4ff33]',
    secondary:
      'bg-[#FF5A1F] text-[#F5F5F5] font-bold hover:shadow-[0_0_28px_rgba(255,90,31,0.5)] hover:bg-[#ff6d38]',
    outline:
      'bg-transparent border border-white/20 text-[#F5F5F5] hover:border-[#C6FF00] hover:text-[#C6FF00] hover:shadow-[0_0_20px_rgba(198,255,0,0.2)]',
    ghost: 'bg-white/5 text-[#F5F5F5] hover:bg-white/10 hover:text-[#C6FF00]',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs tracking-wider uppercase',
    md: 'px-6 py-3 text-sm tracking-wider uppercase',
    lg: 'px-8 py-4 text-base tracking-widest uppercase',
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 350, damping: 20, mass: 0.5 }}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      className={`relative inline-flex items-center justify-center gap-2 rounded-lg transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
