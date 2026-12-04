import { useEffect, useId, useState } from 'react';
import { motion } from 'motion/react';
import { invite } from '../invite';
import { Divider, Bauble, HangingStar, Snowflake } from './Ornaments';

const ease = [0.22, 1, 0.36, 1] as const;

const calc = () => {
  const d = Math.max(0, +new Date(invite.start) - Date.now());
  return [
    [Math.floor(d / 864e5), 'days'],
    [Math.floor((d / 36e5) % 24), 'hours'],
    [Math.floor((d / 6e4) % 60), 'mins'],
    [Math.floor((d / 1e3) % 60), 'secs'],
  ] as const;
};

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1.2, delay, ease },
});

/** A rectangle whose corners are scooped inwards, like a vintage label. */
const notched = (x0: number, y0: number, x1: number, y1: number, r: number) =>
  `M${x0 + r} ${y0} H${x1 - r} A${r} ${r} 0 0 0 ${x1} ${y0 + r} V${y1 - r} A${r} ${r} 0 0 0 ${x1 - r} ${y1} H${x0 + r} A${r} ${r} 0 0 0 ${x0} ${y1 - r} V${y0 + r} A${r} ${r} 0 0 0 ${x0 + r} ${y0} Z`;

/** Little points of light that glint on the gold frame. */
const GLINTS = [
  [50, 3], [50, 97], [2.5, 50], [97.5, 50], [14, 3.5], [86, 96.5], [3, 22], [97, 78],
];

function Glint({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <span
      className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fffbe8]"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        boxShadow: '0 0 4px 2px rgba(255,236,180,0.95), 0 0 12px 4px rgba(255,170,80,0.55)',
        animation: `twinkle ${1.8 + (delay % 3) * 0.5}s ease-in-out ${-delay * 0.45}s infinite`,
      }}
    />
  );
}

/** A deep-red card in a gold frame, tied with a gold bow. */
function TimeCard({ value, label, index }: { value: number; label: string; index: number }) {
  const id = useId().replace(/:/g, '');
  return (
    <div className="relative aspect-[100/124]">
      <svg viewBox="0 0 100 124" className="absolute inset-0 h-full w-full drop-shadow-[0_10px_14px_rgba(110,20,10,0.35)]">
        <defs>
          <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff3cf" />
            <stop offset="0.28" stopColor="#d9a94f" />
            <stop offset="0.5" stopColor="#fbe3a2" />
            <stop offset="0.75" stopColor="#a8732a" />
            <stop offset="1" stopColor="#f3d48f" />
          </linearGradient>
          <radialGradient id={`r${id}`} cx="0.5" cy="0.35" r="0.8">
            <stop offset="0" stopColor="#a8101c" />
            <stop offset="0.6" stopColor="#7a0812" />
            <stop offset="1" stopColor="#4f040b" />
          </radialGradient>
        </defs>
        <path d={notched(1, 1, 99, 123, 11)} fill={`url(#g${id})`} />
        <path d={notched(4.5, 4.5, 95.5, 119.5, 9.5)} fill={`url(#r${id})`} />
        <path d={notched(9, 9, 91, 115, 7.5)} fill="none" stroke={`url(#g${id})`} strokeWidth="1" />
      </svg>

      {GLINTS.map(([x, y], i) => (
        <Glint key={i} x={x} y={y} delay={i + index * 2} />
      ))}

      <img
        src="/xmas/bow-gold.webp"
        alt=""
        draggable={false}
        className="absolute left-1/2 top-0 w-[62%] max-w-none -translate-x-1/2 -translate-y-[46%] drop-shadow-[0_4px_6px_rgba(90,50,0,0.4)]"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center pt-[12%]">
        <span
          className="foil-bright font-serif text-[clamp(2.1rem,9.6vw,2.7rem)] font-semibold leading-none [font-variant-numeric:lining-nums_tabular-nums]"
          style={{ filter: 'drop-shadow(0 2px 0 #7d5014) drop-shadow(0 0 6px rgba(255,200,120,0.35))' }}
        >
          {String(value).padStart(2, '0')}
        </span>
        <span className="font-serif mt-2 text-[clamp(9px,2.6vw,11px)] font-semibold tracking-[0.14em] text-[#fff3dc] uppercase">
          {label}
        </span>
      </div>
    </div>
  );
}

/** The thin swash with two linked hearts under the heading. */
function HeartFlourish() {
  const heart = 'M12 21 C4 14.5 1 11 1 7.5 A5 5 0 0 1 12 5.5 A5 5 0 0 1 23 7.5 C23 11 20 14.5 12 21 Z';
  return (
    <svg viewBox="0 0 300 32" className="mx-auto mt-1 w-[82%] max-w-[330px] text-[#8c0b16]" fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M8 19 C 60 9, 100 25, 136 18" strokeWidth="1.1" />
      <path d="M292 19 C 240 9, 200 25, 164 18" strokeWidth="1.1" />
      <path d={heart} transform="translate(134 6) scale(0.82)" strokeWidth="1.4" />
      <path d={heart} transform="translate(147 6) scale(0.82)" strokeWidth="1.4" />
    </svg>
  );
}

const BOKEH = [
  [6, 30, 80], [92, 40, 100], [12, 70, 70], [88, 82, 90], [30, 92, 60], [74, 58, 46], [50, 22, 70], [20, 48, 40], [80, 14, 54], [60, 86, 50],
];

// scattered glitter: [left %, top %, size px]
const GLITTER = [
  [8, 22, 12], [24, 36, 8], [41, 18, 10], [58, 30, 7], [77, 24, 13], [93, 34, 9], [5, 52, 9], [18, 62, 14], [36, 56, 7],
  [64, 50, 9], [86, 58, 12], [96, 70, 8], [10, 80, 10], [28, 74, 8], [47, 88, 12], [70, 78, 9], [84, 92, 11], [55, 66, 6],
  [33, 94, 9], [90, 10, 8], [15, 8, 7], [68, 42, 6],
];

function Glitter({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} style={{ filter: 'drop-shadow(0 0 3px rgba(255,236,170,0.95))' }}>
      <path d="M10 0 C10.8 7.2 12.8 9.2 20 10 C12.8 10.8 10.8 12.8 10 20 C9.2 12.8 7.2 10.8 0 10 C7.2 9.2 9.2 7.2 10 0Z" fill="#fffaf0" />
    </svg>
  );
}

const GOLD_BG = [
  'radial-gradient(60% 34% at 50% 60%, rgba(255,251,232,0.95), rgba(255,240,200,0.4) 55%, transparent 80%)',
  'radial-gradient(70% 30% at 50% 0%, rgba(255,246,228,0.9), transparent 75%)',
  'linear-gradient(180deg, #fbe8c8 0%, #f7dbab 28%, #f1c985 58%, #e6b263 82%, #d89c48 100%)',
].join(', ');

/** A cream-and-gold pause between the red sections, ticking down to the night. */
export default function Countdown() {
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      className="relative overflow-hidden px-5 pb-24 pt-[clamp(14.5rem,60vw,18rem)] text-center"
      style={{ background: GOLD_BG }}
    >
      {/* gold shine: bokeh, a slow metallic sweep, glitter and dust */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {BOKEH.map(([x, y, s], i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: s,
              height: s,
              background: 'radial-gradient(circle, rgba(255,226,150,0.75), rgba(255,196,100,0.22) 55%, transparent 70%)',
              animation: `twinkle ${3.5 + (i % 4)}s ease-in-out ${-i * 0.9}s infinite`,
            }}
          />
        ))}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.6) 44%, rgba(255,236,180,0.35) 50%, transparent 62%)',
            backgroundSize: '300% 100%',
            animation: 'goldsweep 7s ease-in-out infinite',
            mixBlendMode: 'soft-light',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(1.4px 1.4px at 12% 18%, #fff7d6, transparent), radial-gradient(1.2px 1.2px at 82% 28%, #fff, transparent), radial-gradient(1.6px 1.6px at 64% 72%, #ffe08a, transparent), radial-gradient(1.2px 1.2px at 28% 84%, #fff, transparent), radial-gradient(1.4px 1.4px at 92% 62%, #ffd977, transparent), radial-gradient(1.2px 1.2px at 44% 38%, #fff, transparent), radial-gradient(1.4px 1.4px at 6% 56%, #ffe7a3, transparent), radial-gradient(1px 1px at 56% 8%, #fff, transparent)',
            backgroundSize: '120px 140px',
            animation: 'twinkle 4s ease-in-out infinite',
          }}
        />
        {GLITTER.map(([x, y, s], i) => (
          <span
            key={i}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${x}%`, top: `${y}%`, animation: `twinkle ${2 + (i % 5) * 0.5}s ease-in-out ${-i * 0.55}s infinite` }}
          >
            <Glitter size={Math.round(s * 1.4)} />
          </span>
        ))}
        <Snowflake className="absolute left-[3%] top-[48%] h-14 w-14 text-white/70" />
        <Snowflake className="absolute right-[5%] top-[60%] h-10 w-10 text-white/50" />
      </div>

      {/* poinsettia garlands */}
      <img src="/xmas/garland-poinsettia.webp" alt="" className="pointer-events-none absolute left-0 top-0 w-[52%] max-w-[300px] mix-blend-multiply" />
      <img src="/xmas/garland-poinsettia.webp" alt="" className="pointer-events-none absolute right-0 top-0 w-[52%] max-w-[300px] -scale-x-100 mix-blend-multiply" />
      <img src="/xmas/garland-poinsettia.webp" alt="" className="pointer-events-none absolute bottom-0 left-0 w-[22%] max-w-[130px] -scale-y-100 mix-blend-multiply" />
      <img src="/xmas/garland-poinsettia.webp" alt="" className="pointer-events-none absolute bottom-0 right-0 w-[22%] max-w-[130px] -scale-100 mix-blend-multiply" />

      {/* ornaments on red ribbons */}
      <Bauble x="33%" len={92} size={54} kind="ornate" delay={0.2} thread="red" />
      <HangingStar x="49%" len={56} size={50} delay={1.1} thread="red" />
      <Bauble x="66%" len={84} size={54} kind="plaid" delay={1.4} thread="red" />
      <Bauble x="81%" len={140} size={50} kind="red" delay={0.7} thread="red" />

      <div className="relative z-10">
        <motion.p {...rise(0)} className="font-serif text-[15px] font-semibold tracking-[0.36em] text-[#7a0812]">
          COUNTING DOWN
        </motion.p>
        <motion.div {...rise(0.1)} className="mt-2">
          <Divider tone="red" />
        </motion.div>
        <motion.h3
          {...rise(0.2)}
          className="font-script mt-3 text-[clamp(2.9rem,12.5vw,4.4rem)] leading-[1.1] text-[#7a0812] [text-shadow:0_1px_0_rgba(255,255,255,0.7),0_6px_14px_rgba(122,8,18,0.18)]"
        >
          until we celebrate
        </motion.h3>
        <motion.div {...rise(0.3)}>
          <HeartFlourish />
        </motion.div>

        <motion.div {...rise(0.45)} className="mx-auto mt-12 grid max-w-[400px] grid-cols-4 gap-2.5">
          {t.map(([v, label], i) => (
            <TimeCard key={label} value={v} label={label} index={i} />
          ))}
        </motion.div>

        <motion.div {...rise(0.6)} className="mt-9">
          <Divider tone="antique" />
        </motion.div>
        <motion.p
          {...rise(0.7)}
          className="font-serif mt-3 text-[clamp(1.5rem,7vw,2rem)] font-medium text-[#7a0812] [font-variant-numeric:lining-nums]"
        >
          {invite.dateShort.replace(/·/g, '-')} • {invite.time}
        </motion.p>
      </div>
    </section>
  );
}
