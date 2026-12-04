import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';
import { invite, mapsLink } from '../invite';
import { Divider, Bauble, HangingStar } from './Ornaments';

const ease = [0.22, 1, 0.36, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 20, filter: 'blur(6px)' },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
  viewport: { once: true },
  transition: { duration: 1.3, delay, ease },
});

const BOKEH = [
  [62, 22, 40], [20, 38, 22], [80, 48, 34], [52, 60, 18], [90, 72, 46], [12, 52, 14], [70, 86, 30], [40, 30, 12], [86, 30, 16],
];

export default function Venue() {
  return (
    <section
      className="relative min-h-[100svh] overflow-hidden px-6 pb-28 pt-[clamp(17rem,70vw,21rem)] text-center"
      style={{ background: 'radial-gradient(90% 60% at 55% 50%, #b8121e 0%, #8c0b16 45%, #5c060d 80%, #3e040a 100%)' }}
    >
      {/* bokeh */}
      <div aria-hidden className="absolute inset-0">
        {BOKEH.map(([x, y, s], i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: s,
              height: s,
              background: 'radial-gradient(circle, rgba(255,120,100,0.5), rgba(255,80,60,0.1) 60%, transparent 70%)',
              animation: `twinkle ${3 + (i % 4)}s ease-in-out ${-i * 0.8}s infinite`,
            }}
          />
        ))}
      </div>

      {/* pine garlands in both top corners */}
      <img src="/xmas/corner-garland.webp" alt="" className="pointer-events-none absolute -left-6 -top-6 w-[46%] max-w-[270px]" />
      <img src="/xmas/corner-garland.webp" alt="" className="pointer-events-none absolute -right-6 -top-6 w-[46%] max-w-[270px] -scale-x-100" />

      {/* swinging ornaments */}
      <Bauble x="12%" len={150} size={58} kind="plaid" delay={0} />
      <HangingStar x="20%" len={110} size={38} delay={0.8} />
      <Bauble x="33%" len={70} size={50} kind="red" delay={1.6} />
      <HangingStar x="47%" len={46} size={52} delay={0.3} />
      <HangingStar x="66%" len={96} size={34} delay={1.2} />
      <Bauble x="76%" len={130} size={54} kind="ornate" delay={0.5} />
      <Bauble x="90%" len={190} size={46} kind="gold" delay={2} />

      {/* glowing tree peeking in from the bottom-left */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 w-[58%] max-w-[360px] -translate-x-[38%]"
        style={{
          maskImage: 'linear-gradient(to right, #000 55%, transparent 92%)',
          WebkitMaskImage: 'linear-gradient(to right, #000 55%, transparent 92%)',
        }}
      >
        <img
          src="/xmas/tree-corner.webp"
          alt=""
          className="w-full"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent, #000 30%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent, #000 30%)',
          }}
        />
      </div>

      <div className="relative z-10">
        <motion.p {...rise(0)} className="font-serif text-[13px] font-medium tracking-[0.36em] text-[#fbe6b0] [font-variant-numeric:lining-nums] [text-shadow:0_2px_6px_rgba(60,0,0,0.6)]">
          THE DOORS OPEN AT {invite.time}
        </motion.p>
        <motion.div {...rise(0.1)} className="mt-4">
          <Divider />
        </motion.div>

        <motion.h3
          {...rise(0.25)}
          className="foil-bright font-serif mt-6 text-[clamp(3.1rem,14vw,5.2rem)] font-medium leading-[1.02]"
          style={{ filter: 'drop-shadow(0 2px 0 #8a5a1e) drop-shadow(0 10px 16px rgba(40,0,0,0.5))' }}
        >
          {invite.venue}
        </motion.h3>

        <motion.div {...rise(0.45)} className="mt-6">
          <Divider />
        </motion.div>
        <motion.p {...rise(0.55)} className="font-serif mt-5 text-2xl italic text-[#fff3dc] [font-variant-numeric:lining-nums] [text-shadow:0_2px_8px_rgba(60,0,0,0.6)]">
          {invite.address && <span className="block">{invite.address}</span>}
          <span className="block">{invite.venueArea}</span>
        </motion.p>

        {/* our home, glowing for Christmas, in a gold frame */}
        <motion.div
          initial={{ opacity: 0, y: 40, clipPath: 'inset(12% 12% 12% 12% round 24px)' }}
          whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 22px)' }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.6, ease }}
          className="relative mx-auto mt-9 w-[82%] max-w-[340px] rounded-[22px] bg-gradient-to-br from-[#fff1c8] via-[#c99a52] to-[#6e4a18] p-[2px] shadow-[0_0_50px_rgba(255,190,110,0.35),0_30px_50px_-20px_rgba(30,0,0,0.9)]"
        >
          <div className="relative overflow-hidden rounded-[20px]">
            <img
              src="/xmas/home.webp"
              alt="A snowy cabin glowing with Christmas lights, a wreath, a snowman and a sleigh of gifts"
              className="aspect-[4/5] w-full object-cover"
              style={{ animation: 'kenburns 24s ease-in-out infinite alternate' }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3e040a]/45 via-transparent to-transparent" />
            <div className="sheen pointer-events-none absolute inset-0" />
          </div>
        </motion.div>

        <motion.a
          {...rise(0.75)}
          href={mapsLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="font-serif mt-9 inline-flex items-center gap-3 rounded-full border border-[#f3d48f] bg-[#7a0812]/40 px-7 py-3.5 text-[15px] font-medium tracking-[0.18em] text-[#fbe6b0] shadow-[0_0_24px_rgba(255,200,120,0.35),inset_0_0_14px_rgba(255,200,120,0.15)] transition hover:bg-[#f3d48f]/15"
        >
          <MapPin className="h-5 w-5" />
          GET DIRECTIONS
        </motion.a>
      </div>
    </section>
  );
}
