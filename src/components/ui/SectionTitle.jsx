import { Reveal } from './Reveal';

export function SectionTitle({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl ${alignment} ${className}`}>
      {eyebrow && (
        <Reveal>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#C6FF00] mb-3">
            <span className="w-6 h-[2px] bg-[#C6FF00] inline-block" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-wide leading-[0.95] text-[#F5F5F5]">
          {title}{' '}
          {highlight && (
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C6FF00] to-[#FF5A1F]">
              {highlight}
            </span>
          )}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.1}>
          <p className="mt-4 text-base sm:text-lg text-[#9A9AA3] leading-relaxed">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
