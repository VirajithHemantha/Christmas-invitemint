import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CalendarDays } from 'lucide-react';
import { invite, googleCalendarLink } from '../invite';
import { Snowflake, Divider, GoldStar, Bauble, HangingStar } from './Ornaments';

const ease = [0.22, 1, 0.36, 1] as const;

const calc = () => {
  const d = Math.max(0, +new Date(invite.start) - Date.now());
  return [
    [Math.floor(d / 864e5), 'days'],
    [Math.floor((d / 36e5) % 24), 'hours'],
    [Math.floor((d / 6e4) % 60), 'min'],
    [Math.floor((d / 1e3) % 60), 'sec'],
  ] as const;
};

/** A sagging string of big warm bulbs. */
function Bulbs() {
  const pts = Array.from({ length: 9 }, (_, i) => {
    const t = (i + 0.5) / 9;
    return { x: 18 + t * 82, y: 10 + Math.sin(t * Math.PI) * 46 };
  });
  return (
    <div aria-hidden className="absolute inset-x-0 top-0 h-28">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 112" preserveAspectRatio="none">
        <path d="M18 10 Q59 102 100 10" fill="none" stroke="#3b2412" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      </svg>
      {pts.map((p, i) => (
        <span
          key={i}
          className="absolute block h-3.5 w-2.5 -translate-x-1/2 rounded-[50%_50%_50%_50%/40%_40%_60%_60%]"
          style={{
            left: `${p.x}%`,
            top: p.y,
            background: 'radial-gradient(circle at 45% 35%, #fff, #ffe2a0 45%, #ffb347)',
            boxShadow: '0 0 10px 3px rgba(255,214,130,0.95), 0 0 30px 10px rgba(255,180,80,0.45)',
            animation: `twinkle ${2.4 + (i % 3) * 0.6}s ease-in-out ${-i * 0.4}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

/** A plush Santa hat to perch on the "4". */
function SantaHat({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 90" className={className}>
      <defs>
        <linearGradient id="hatRed" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff3b45" />
          <stop offset="0.55" stopColor="#c4111f" />
          <stop offset="1" stopColor="#6e0710" />
        </linearGradient>
        <radialGradient id="fur" cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#f3ece3" />
          <stop offset="1" stopColor="#cfc4b6" />
        </radialGradient>
        <filter id="fluff" x="-20%" y="-40%" width="140%" height="180%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
        </filter>
      </defs>
      {/* body flopping to the right */}
      <path d="M14 62 C 22 30, 48 12, 76 16 C 96 19, 104 34, 104 50 C 98 40, 88 34, 76 36 C 70 46, 78 58, 86 62 Z" fill="url(#hatRed)" />
      <path d="M34 40 C 48 26, 66 22, 82 26" stroke="#ff8088" strokeOpacity="0.45" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* fur brim */}
      <rect x="6" y="56" width="88" height="22" rx="11" fill="url(#fur)" filter="url(#fluff)" />
      {/* pompom */}
      <circle cx="104" cy="56" r="11" fill="url(#fur)" filter="url(#fluff)" />
    </svg>
  );
}

export default function SaveDate() {
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  const [weekday, dm] = invite.dateLong.split(', ');
  const day = dm?.split(' ')[0] ?? '';
  const month = dm?.split(' ').slice(1).join(' ') ?? '';

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 1.2, delay, ease },
  });

  return (
    <section
      className="relative overflow-hidden px-5 pb-[clamp(9rem,32vw,13rem)] pt-[clamp(13rem,52vw,17rem)] text-center"
      style={{
        background: 'radial-gradient(80% 55% at 50% 45%, #d01a26 0%, #a90f1b 40%, #7a0812 75%, #4f040b 100%)',
      }}
    >
      {/* bokeh */}
      <div aria-hidden className="absolute inset-0">
        {[
          [8, 30, 46], [88, 22, 30], [14, 60, 26], [84, 56, 40], [6, 78, 34], [92, 80, 24], [30, 14, 18], [70, 40, 16], [22, 44, 12], [78, 70, 14],
        ].map(([x, y, s], i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: s,
              height: s,
              background: 'radial-gradient(circle, rgba(255,190,120,0.45), rgba(255,120,80,0.08) 60%, transparent 70%)',
              animation: `twinkle ${3 + (i % 4)}s ease-in-out ${-i}s infinite`,
            }}
          />
        ))}
        <Snowflake className="absolute left-[3%] top-[38%] h-16 w-16 text-[#ff6a6a]/25" />
        <Snowflake className="absolute right-[4%] top-[64%] h-20 w-20 text-[#ff6a6a]/20" />
        <Snowflake className="absolute right-[22%] top-[16%] h-10 w-10 text-[#ff8a7a]/30" />
      </div>

      {/* ───── top decorations ───── */}
      <img src="/xmas/corner-garland.webp" alt="" className="pointer-events-none absolute -left-4 -top-4 w-[44%] max-w-[260px]" />
      <Bulbs />
      <Bauble x="40%" len={70} size={50} kind="gold" delay={0.6} />
      <Bauble x="80%" len={92} size={54} kind="ornate" delay={1.2} />
      <HangingStar x="7%" top="20%" len={48} size={44} delay={0} />
      <HangingStar x="88%" top="27%" len={64} size={36} delay={1} />

      {/* ───── content ───── */}
      <div className="relative z-10">
        <motion.p {...rise(0)} className="font-serif text-[15px] font-medium tracking-[0.42em] text-[#fbe6b0] [text-shadow:0_2px_6px_rgba(80,0,0,0.6)]">
          SAVE THE DATE
        </motion.p>
        <motion.div {...rise(0.1)} className="mt-3">
          <Divider />
        </motion.div>

        {/* 24 + hat + swirl + December */}
        <div className="relative mx-auto mt-4 w-fit">
          <svg aria-hidden viewBox="0 0 300 120" className="pointer-events-none absolute left-1/2 top-[44%] w-[125%] -translate-x-1/2 -translate-y-1/2">
            <motion.path
              d="M30 80 C 40 40, 230 20, 270 52 C 300 76, 170 110, 60 92"
              fill="none"
              stroke="#f0cf86"
              strokeWidth="1.6"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.2, delay: 0.5, ease }}
              style={{ filter: 'drop-shadow(0 0 4px rgba(255,220,150,0.8))' }}
            />
          </svg>

          <motion.span
            initial={{ opacity: 0, scale: 0.8, filter: 'blur(12px)' }}
            whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease }}
            className="relative block"
          >
            <span
              className="foil-bright font-serif block text-[clamp(10rem,54vw,17rem)] font-semibold leading-[0.85] [font-variant-numeric:lining-nums]"
              style={{ filter: 'drop-shadow(0 2px 0 #b07a2a) drop-shadow(0 3px 0 #7d5014) drop-shadow(0 12px 18px rgba(60,0,0,0.55))' }}
            >
              {day}
            </span>
            <motion.span
              initial={{ y: -60, rotate: -25, opacity: 0 }}
              whileInView={{ y: 0, rotate: 12, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 90, damping: 9, delay: 1.1 }}
              className="absolute -right-[13%] -top-[16%] block w-[40%] origin-bottom-left drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]"
            >
              <SantaHat className="w-full" />
            </motion.span>
          </motion.span>

          <motion.span
            {...rise(0.6)}
            className="foil-bright font-script relative -mt-[0.32em] block text-[clamp(4rem,19vw,6.5rem)] leading-none"
            style={{ filter: 'drop-shadow(0 2px 0 #8a5a1e) drop-shadow(0 8px 14px rgba(60,0,0,0.5))' }}
          >
            {month}
          </motion.span>
        </div>

        <motion.div {...rise(0.8)} className="mt-4">
          <Divider />
        </motion.div>

        <motion.p {...rise(0.9)} className="font-serif mt-6 text-[1.45rem] italic text-[#fff3dc] [text-shadow:0_2px_8px_rgba(60,0,0,0.6)]">
          {weekday} · {invite.time} {invite.timeNote}
        </motion.p>

        <motion.div {...rise(1)} className="mx-auto mt-7 flex max-w-sm items-stretch">
          {t.map(([v, label], i) => (
            <div key={label} className="flex flex-1 items-stretch">
              {i > 0 && <span className="w-px bg-gradient-to-b from-transparent via-[#f3d48f]/70 to-transparent" />}
              <div className="flex-1">
                <div className="foil-bright font-serif text-[2.6rem] font-semibold leading-none [font-variant-numeric:lining-nums_tabular-nums]" style={{ filter: 'drop-shadow(0 2px 0 #8a5a1e)' }}>
                  {String(v).padStart(2, '0')}
                </div>
                <div className="font-serif mt-2 text-[11px] font-medium tracking-[0.25em] text-[#fff3dc] uppercase">{label}</div>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div {...rise(1.2)} className="mt-9 flex items-center justify-center gap-3">
          <span className="h-px max-w-16 flex-1 bg-gradient-to-r from-transparent to-[#f3d48f]" />
          <a
            href={googleCalendarLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-serif relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#f3d48f] bg-[#7a0812]/40 px-7 py-3.5 text-[15px] font-medium tracking-[0.18em] text-[#fbe6b0] shadow-[0_0_24px_rgba(255,200,120,0.35),inset_0_0_14px_rgba(255,200,120,0.15)] transition hover:bg-[#f3d48f]/15"
          >
            <CalendarDays className="h-5 w-5" />
            ADD TO CALENDAR
          </a>
          <span className="h-px max-w-16 flex-1 bg-gradient-to-l from-transparent to-[#f3d48f]" />
        </motion.div>
      </div>

      {/* gifts along the bottom */}
      <img
        src="/xmas/gifts-strip.webp"
        alt=""
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent, #000 35%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, #000 35%)',
        }}
      />
      <GoldStar className="absolute bottom-[3%] left-1/2 h-16 w-16 -translate-x-1/2 drop-shadow-[0_0_14px_rgba(255,210,120,0.8)]" />
    </section>
  );
}
