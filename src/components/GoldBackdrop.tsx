/**
 * The champagne-gold backdrop shared by the light sections: a warm glow with slowly
 * turning light rays, a fine gold double-line frame with diamond corners, and
 * twinkling sparkles. Purely decorative, it sits behind the section content.
 */

const SPARKLES = [
  [12, 24, 10], [84, 18, 14], [22, 62, 8], [78, 46, 10], [8, 84, 12], [90, 78, 9], [48, 92, 8], [62, 30, 7], [36, 40, 6], [70, 88, 11],
];

function Sparkle({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size}>
      <path d="M10 0 C10.8 7.2 12.8 9.2 20 10 C12.8 10.8 10.8 12.8 10 20 C9.2 12.8 7.2 10.8 0 10 C7.2 9.2 9.2 7.2 10 0Z" fill="#c4922f" />
    </svg>
  );
}

function Corner({ className }: { className: string }) {
  return <span className={`absolute h-2.5 w-2.5 rotate-45 border border-[#b8862f]/70 bg-[#fbf0d6] ${className}`} />;
}

export default function GoldBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(90% 60% at 50% 38%, #fffdf7 0%, #fbf1dc 35%, #f0dcb0 72%, #dfbd7c 100%)' }}
      />
      {/* slow, soft light rays */}
      <div
        className="absolute left-1/2 top-[38%] h-[160vmax] w-[160vmax] -translate-x-1/2 -translate-y-1/2 opacity-[0.35]"
        style={{
          background: 'repeating-conic-gradient(from 0deg, rgba(255,255,255,0.9) 0deg 4deg, transparent 4deg 14deg)',
          maskImage: 'radial-gradient(closest-side, #000 10%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(closest-side, #000 10%, transparent 70%)',
          animation: 'rays 120s linear infinite',
        }}
      />
      {/* faint satin sheen */}
      <div
        className="absolute inset-0 opacity-40 mix-blend-soft-light"
        style={{ background: 'repeating-linear-gradient(115deg, rgba(255,255,255,0.35) 0 2px, transparent 2px 9px)' }}
      />

      {/* fine gold double frame */}
      <div className="absolute inset-3 rounded-[18px] border border-[#b8862f]/45" />
      <div className="absolute inset-[18px] rounded-[14px] border border-[#b8862f]/25" />
      <Corner className="left-[8px] top-[8px]" />
      <Corner className="right-[8px] top-[8px]" />
      <Corner className="bottom-[8px] left-[8px]" />
      <Corner className="bottom-[8px] right-[8px]" />

      {/* twinkling sparkles */}
      {SPARKLES.map(([x, y, s], i) => (
        <span
          key={i}
          className="absolute"
          style={{ left: `${x}%`, top: `${y}%`, animation: `twinkle ${2.6 + (i % 4) * 0.7}s ease-in-out ${-i * 0.6}s infinite` }}
        >
          <Sparkle size={s} />
        </span>
      ))}
    </div>
  );
}
