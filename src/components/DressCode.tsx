import { motion } from 'motion/react';
import { invite } from '../invite';
import { Divider, HangingStar } from './Ornaments';

const ease = [0.22, 1, 0.36, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 20, filter: 'blur(6px)' },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
  viewport: { once: true },
  transition: { duration: 1.2, delay, ease },
});

function Label({ children }: { children: string }) {
  return (
    <div className="flex items-center justify-center gap-3">
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#a3121f]/70" />
      <span className="font-script text-4xl text-[#8c0b16] [text-shadow:0_1px_0_rgba(255,255,255,0.6)]">{children}</span>
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#a3121f]/70" />
    </div>
  );
}

/** An outfit row standing on a soft golden spotlight, sliding in from one side. */
function Showcase({ src, from, label }: { src: string; from: 'left' | 'right'; label: string }) {
  return (
    <div className="relative mt-5">
      <div
        aria-hidden
        className="absolute inset-x-[4%] bottom-[-4%] h-[22%] rounded-[50%] blur-md"
        style={{ background: 'radial-gradient(closest-side, rgba(255,255,255,0.85), rgba(255,240,210,0.35) 60%, transparent)' }}
      />
      <motion.img
        src={src}
        alt={label}
        initial={{ opacity: 0, x: from === 'left' ? -80 : 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.4, ease }}
        className="relative mx-auto w-full max-w-[520px] drop-shadow-[0_18px_20px_rgba(90,40,0,0.35)]"
      />
    </div>
  );
}

const ACCESSORIES = [
  { src: '/xmas/acc-hat.webp', w: 92, label: 'Santa hat' },
  { src: '/xmas/acc-antlers.webp', w: 70, label: 'Reindeer antlers' },
  { src: '/xmas/acc-scarf.webp', w: 54, label: 'Knit scarf' },
  { src: '/xmas/acc-beanie.webp', w: 46, label: 'Bobble beanie' },
];

export default function DressCode() {
  return (
    <section
      className="relative overflow-hidden px-5 pb-24 pt-40 text-center"
      style={{ background: 'radial-gradient(90% 50% at 50% 30%, #fffaf0 0%, #f8ead0 35%, #ecd3a0 75%, #d9b46e 100%)' }}
    >
      <img src="/xmas/corner-garland.webp" alt="" className="pointer-events-none absolute -left-5 -top-5 w-[38%] max-w-[230px]" />
      <img src="/xmas/corner-garland.webp" alt="" className="pointer-events-none absolute -right-5 -top-5 w-[38%] max-w-[230px] -scale-x-100" />
      <HangingStar x="44%" len={60} size={40} delay={0.4} />

      <div className="relative z-10">
        <motion.p {...rise(0)} className="font-serif text-[13px] font-semibold tracking-[0.42em] text-[#8c0b16]">
          DRESS CODE
        </motion.p>
        <motion.div {...rise(0.1)} className="mt-3">
          <Divider tone="red" />
        </motion.div>
        <motion.h3
          {...rise(0.2)}
          className="foil-red font-script mt-4 text-[clamp(3.2rem,14vw,5rem)] leading-[1.05]"
          style={{ filter: 'drop-shadow(0 2px 0 #c99a52) drop-shadow(0 8px 12px rgba(110,7,16,0.25))' }}
        >
          {invite.dressCode}
        </motion.h3>
        <motion.p {...rise(0.3)} className="font-serif mt-3 text-xl italic text-[#5c060d]/85">
          festive formal · velvet, satin &amp; sequins
        </motion.p>

        <motion.div {...rise(0)} className="mt-12">
          <Label>For him</Label>
        </motion.div>
        <Showcase src="/xmas/look-him.webp" from="left" label="Velvet and wine suits, a cream suit, and a red shirt with black trousers" />

        <motion.div {...rise(0)} className="mt-14">
          <Label>For her</Label>
        </motion.div>
        <Showcase src="/xmas/look-her.webp" from="right" label="Red velvet, satin and sequin gowns, and a champagne gown" />

        <motion.div {...rise(0)} className="mt-14">
          <Label>A festive touch</Label>
        </motion.div>
        <div className="mt-6 flex items-end justify-center gap-5">
          {ACCESSORIES.map((a, i) => (
            <motion.div
              key={a.src}
              initial={{ opacity: 0, y: 30, scale: 0.7 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 110, damping: 11, delay: 0.15 * i }}
            >
              <img
                src={a.src}
                alt={a.label}
                className="drop-shadow-[0_10px_12px_rgba(90,40,0,0.35)]"
                style={{ width: a.w, animation: `floaty ${3.4 + i * 0.5}s ease-in-out ${-i * 0.7}s infinite` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
