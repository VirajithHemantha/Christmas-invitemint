import { useEffect, useState } from 'react';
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

/** A champagne-gold pause between the red sections, ticking down to the night. */
export default function Countdown() {
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      className="relative overflow-hidden px-5 pb-24 pt-44 text-center"
      style={{ background: 'radial-gradient(90% 70% at 50% 40%, #fffaf0 0%, #f8ead0 40%, #ecd3a0 78%, #d9b46e 100%)' }}
    >
      {/* soft snowflakes */}
      <Snowflake className="absolute left-[5%] top-[52%] h-14 w-14 text-[#c99a52]/30" />
      <Snowflake className="absolute right-[6%] top-[70%] h-16 w-16 text-[#c99a52]/25" />
      <Snowflake className="absolute right-[30%] top-[86%] h-8 w-8 text-[#c99a52]/35" />

      {/* red baubles swinging from the top */}
      <Bauble x="14%" len={90} size={50} kind="red" delay={0.2} />
      <HangingStar x="32%" len={50} size={34} delay={1.1} />
      <Bauble x="68%" len={56} size={46} kind="plaid" delay={1.4} />
      <Bauble x="87%" len={110} size={44} kind="red" delay={0.7} />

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

        <motion.div {...rise(0.4)} className="mx-auto mt-9 grid max-w-sm grid-cols-4 gap-2.5">
          {t.map(([v, label]) => (
            <div
              key={label}
              className="rounded-2xl bg-gradient-to-br from-[#fff1c8] via-[#c99a52] to-[#8a5a1e] p-[1.5px] shadow-[0_14px_24px_-12px_rgba(110,7,16,0.55)]"
            >
              <div
                className="rounded-[15px] py-4"
                style={{ background: 'radial-gradient(120% 90% at 50% 20%, #c4111f 0%, #8c0b16 60%, #5c060d 100%)' }}
              >
                <div
                  className="foil-bright font-serif text-[2.3rem] font-semibold leading-none [font-variant-numeric:lining-nums_tabular-nums]"
                  style={{ filter: 'drop-shadow(0 2px 0 #7d5014)' }}
                >
                  {String(v).padStart(2, '0')}
                </div>
                <div className="font-serif mt-2 text-[10px] font-semibold tracking-[0.22em] text-[#fbe6b0] uppercase">{label}</div>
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
