import type { CSSProperties } from 'react';

/* Hand-drawn Christmas ornaments shared by the date and venue sections. */


export function Snowflake({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
      {[0, 60, 120].map((r) => (
        <g key={r} transform={`rotate(${r} 12 12)`}>
          <path d="M12 2v20M12 5l-2.2-2.2M12 5l2.2-2.2M12 19l-2.2 2.2M12 19l2.2 2.2" />
        </g>
      ))}
    </svg>
  );
}

const DIVIDER_TONES = {
  gold: ['text-[#f3d48f]', 'to-[#f3d48f]/80'],
  red: ['text-[#a3121f]', 'to-[#a3121f]/70'],
  antique: ['text-[#b07a2a]', 'to-[#b07a2a]/80'],
} as const;

export function Divider({ tone = 'gold' }: { tone?: keyof typeof DIVIDER_TONES }) {
  const [c, line] = DIVIDER_TONES[tone];
  return (
    <div className={`flex items-center justify-center gap-3 ${c}`}>
      <span className={`h-px w-24 bg-gradient-to-r from-transparent ${line}`} />
      <Snowflake className="h-5 w-5" />
      <span className={`h-px w-24 bg-gradient-to-l from-transparent ${line}`} />
    </div>
  );
}

export function GoldStar({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <img src="/xmas/star.webp" alt="" draggable={false} className={`object-contain ${className}`} style={style} />
  );
}

export type BallKind = 'red' | 'gold' | 'ornate' | 'plaid';

// ornate and plaid balls carry a wide bow, so they need a little more width
const BALLS: Record<BallKind, { src: string; scale: number }> = {
  red: { src: '/xmas/ball-red.webp', scale: 1 },
  gold: { src: '/xmas/ball-gold.webp', scale: 1 },
  ornate: { src: '/xmas/ball-ornate.webp', scale: 1.3 },
  plaid: { src: '/xmas/ball-plaid.webp', scale: 1.3 },
};

export type ThreadTone = 'gold' | 'red';

/** The string an ornament hangs from: a fine gold thread, or a red satin ribbon for light backgrounds. */
function Thread({ len, tone }: { len: number; tone: ThreadTone }) {
  return tone === 'red' ? (
    <span
      className="mx-auto block w-[2.5px] rounded-full shadow-[0_1px_2px_rgba(90,0,0,0.35)]"
      style={{ height: len, background: 'linear-gradient(90deg, #6e0710, #d42a34 45%, #ff7a7a 55%, #8c0b16)' }}
    />
  ) : (
    <span className="mx-auto block w-px bg-gradient-to-b from-[#f3d48f]/30 to-[#f3d48f]" style={{ height: len }} />
  );
}

/** A Christmas ball hanging on a thread, swaying gently. */
export function Bauble({ x, len, size, kind, delay, thread = 'gold' }: { x: string; len: number; size: number; kind: BallKind; delay: number; thread?: ThreadTone }) {
  const ball = BALLS[kind];
  return (
    <div className="absolute top-0 -translate-x-1/2" style={{ left: x }}>
      <div className="flex origin-top flex-col items-center" style={{ animation: `sway ${3.6 + delay}s ease-in-out ${-delay * 1.7}s infinite` }}>
        <Thread len={len} tone={thread} />
        <img
          src={ball.src}
          alt=""
          draggable={false}
          className="-mt-0.5 max-w-none drop-shadow-[0_12px_14px_rgba(40,0,0,0.5)]"
          style={{ width: size * ball.scale }}
        />
      </div>
    </div>
  );
}

/** A gold star dangling on a thread. */
export function HangingStar({ x, top = '0%', len, size, delay, thread = 'gold' }: { x: string; top?: string; len: number; size: number; delay: number; thread?: ThreadTone }) {
  return (
    <div className="absolute" style={{ left: x, top }}>
      <div className="origin-top" style={{ animation: `sway ${3.8 + delay}s ease-in-out ${-delay * 1.3}s infinite` }}>
        <Thread len={len} tone={thread} />
        <GoldStar
          className="-mt-1 drop-shadow-[0_0_10px_rgba(255,210,120,0.65)]"
          style={{ width: size, height: size }}
        />
      </div>
    </div>
  );
}
