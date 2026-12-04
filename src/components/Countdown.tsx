import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { invite } from '../invite';
import { Divider, Bauble, HangingStar } from './Ornaments';
import GoldBackdrop from './GoldBackdrop';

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

// Bulbs sit in the middle of the gold band (BAND px wide) around each card:
// along the edges, plus one tucked into each rounded corner.
const BAND = 8;
const C = `${BAND / 2}px`;
const along = (f: number) => `calc(${BAND / 2}px + (100% - ${BAND}px) * ${f})`;
const CORNER = '8px';
const BULBS: { left: string; top: string }[] = [
  ...[0.22, 0.41, 0.59, 0.78].map((f) => ({ left: along(f), top: C })),
  ...[0.18, 0.34, 0.5, 0.66, 0.82].map((f) => ({ left: `calc(100% - ${C})`, top: along(f) })),
  ...[0.78, 0.59, 0.41, 0.22].map((f) => ({ left: along(f), top: `calc(100% - ${C})` })),
  ...[0.82, 0.66, 0.5, 0.34, 0.18].map((f) => ({ left: C, top: along(f) })),
  { left: CORNER, top: CORNER },
  { left: `calc(100% - ${CORNER})`, top: CORNER },
  { left: `calc(100% - ${CORNER})`, top: `calc(100% - ${CORNER})` },
  { left: CORNER, top: `calc(100% - ${CORNER})` },
];

/** A tiny red glass bulb with a warm glow. */
function Bulb({ left, top, delay }: { left: string; top: string; delay: number }) {
  return (
    <span
      className="absolute h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        left,
        top,
        background: 'radial-gradient(circle at 35% 30%, #fff 0, #ffb3b3 22%, #ff2a35 52%, #8c0010 100%)',
        boxShadow: '0 0 4px 1px rgba(255,50,60,0.9), 0 0 12px 3px rgba(255,40,50,0.45)',
        animation: `bulb 1.8s ease-in-out ${delay}s infinite`,
      }}
    />
  );
}

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1.2, delay, ease },
});

/** A champagne-gold pause between the red sections, ticking down to the night. */
export default function Countdown() {
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-[#f6e6c4] px-5 pb-24 pt-44 text-center"
    >
      <GoldBackdrop />

      {/* red baubles swinging from the top */}
      <Bauble x="14%" len={90} size={50} kind="red" delay={0.2} thread="red" />
      <HangingStar x="32%" len={50} size={34} delay={1.1} thread="red" />
      <Bauble x="68%" len={56} size={46} kind="plaid" delay={1.4} thread="red" />
      <Bauble x="87%" len={110} size={44} kind="red" delay={0.7} thread="red" />

      <div className="relative z-10">
        <motion.p {...rise(0)} className="font-serif text-[13px] font-semibold tracking-[0.42em] text-[#8c0b16]">
          COUNTING DOWN
        </motion.p>
        <motion.div {...rise(0.1)} className="mt-3">
          <Divider tone="red" />
        </motion.div>
        <motion.h3
          {...rise(0.2)}
          className="foil-red font-script mt-3 text-[clamp(2.8rem,12vw,4.2rem)] leading-[1.1]"
          style={{ filter: 'drop-shadow(0 2px 0 #c99a52) drop-shadow(0 8px 12px rgba(110,7,16,0.25))' }}
        >
          until we celebrate
        </motion.h3>

        <motion.div {...rise(0.4)} className="mx-auto mt-9 grid max-w-sm grid-cols-4 gap-2">
          {t.map(([v, label], k) => (
            <div
              key={label}
              className="relative rounded-[18px] bg-gradient-to-br from-[#fff1c8] via-[#c99a52] to-[#8a5a1e] shadow-[0_14px_24px_-12px_rgba(110,7,16,0.6)]"
              style={{ padding: BAND }}
            >
              {/* marquee of red bulbs, alternate ones glowing in turn */}
              {BULBS.map((b, i) => (
                <Bulb key={i} left={b.left} top={b.top} delay={-((i + k) % 2) * 0.9} />
              ))}
              <div
                className="rounded-[10px] py-3.5 shadow-[inset_0_0_0_1px_rgba(255,220,150,0.35)]"
                style={{ background: 'radial-gradient(120% 90% at 50% 20%, #c4111f 0%, #8c0b16 60%, #5c060d 100%)' }}
              >
                <div
                  className="foil-bright font-serif text-[2.1rem] font-semibold leading-none [font-variant-numeric:lining-nums_tabular-nums]"
                  style={{ filter: 'drop-shadow(0 2px 0 #7d5014)' }}
                >
                  {String(v).padStart(2, '0')}
                </div>
                <div className="font-serif mt-2 text-[9px] font-semibold tracking-[0.2em] text-[#fbe6b0] uppercase">{label}</div>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.p {...rise(0.6)} className="font-serif mt-8 text-xl italic text-[#5c060d]/85 [font-variant-numeric:lining-nums]">
          {invite.dateShort} · {invite.time}
        </motion.p>
      </div>
    </section>
  );
}
