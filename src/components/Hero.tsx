import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { invite } from '../invite';

const ease = [0.22, 1, 0.36, 1] as const;

function Letters({ text, delay, ready, className, letterClass = '' }: { text: string; delay: number; ready: boolean; className?: string; letterClass?: string }) {
  return (
    <span className={className} aria-label={text}>
      {[...text].map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          className={`inline-block ${letterClass}`}
          initial={{ opacity: 0, y: '0.45em', filter: 'blur(10px)' }}
          animate={ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ delay: delay + i * 0.07, duration: 1.2, ease }}
        >
          {ch === ' ' ? ' ' : ch}
        </motion.span>
      ))}
    </span>
  );
}

const videoMask = {
  maskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
  WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
};

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const vScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const tY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const tFade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const [first, ...rest] = invite.eventName.split(' ');

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { delay, duration: 1.3, ease },
  });

  return (
    <section id="hero" ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden bg-wine">
      {/* blurred fill for wide screens */}
      <img src="/xmas/tree-hero-poster.jpg" alt="" className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-75" />

      <motion.div style={{ scale: vScale }} className="absolute inset-0 flex justify-center">
        <video
          className="h-full w-full object-cover md:w-auto md:max-w-none"
          style={videoMask}
          src="/xmas/tree-hero.mp4"
          poster="/xmas/tree-hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
        />
      </motion.div>

      {/* depth + legibility */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#2a0408]/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[64%] bg-[linear-gradient(to_top,#1c0205_0%,#2a0408_30%,rgba(42,4,8,0.85)_55%,transparent_100%)]" />
      <div className="absolute inset-x-[-20%] bottom-[4%] h-[46%] bg-[radial-gradient(closest-side,rgba(18,1,3,0.75),transparent)]" />

      <motion.div
        style={{ y: tY, opacity: tFade }}
        className="relative z-10 flex h-full flex-col items-center justify-end px-6 pb-[max(1.75rem,env(safe-area-inset-bottom))] text-center"
      >
        <motion.p {...fade(0.3)} className="eyebrow !text-[11px] text-ivory [text-shadow:0_1px_8px_rgba(0,0,0,0.95)]">
          {invite.eyebrow}
        </motion.p>

        <h1 className="mt-2 leading-[0.88]">
          <Letters
            text={first}
            delay={0.5}
            ready={ready}
            letterClass="foil-bright pr-[0.04em]"
            className="font-serif block text-[clamp(4.2rem,21vw,9rem)] font-medium italic [filter:drop-shadow(0_3px_6px_rgba(0,0,0,0.9))_drop-shadow(0_0_22px_rgba(255,200,120,0.35))]"
          />
          {rest.length > 0 && (
            <Letters
              text={rest.join(' ')}
              delay={1.1}
              ready={ready}
              className="font-script block -mt-1 text-[clamp(3.4rem,16vw,7rem)] text-ivory [filter:drop-shadow(0_3px_6px_rgba(0,0,0,0.95))]"
            />
          )}
        </h1>

        <motion.div {...fade(1.8)} className="mt-5 flex items-center gap-4">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-champagne" />
          <span className="font-serif text-xl font-medium tracking-[0.3em] text-ivory [text-shadow:0_2px_8px_rgba(0,0,0,0.95)]">{invite.dateShort}</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-champagne" />
        </motion.div>
        <motion.p {...fade(2.1)} className="font-serif mt-2 text-lg italic text-ivory/90 [text-shadow:0_2px_8px_rgba(0,0,0,0.95)]">
          {invite.host}
        </motion.p>

        <motion.div {...fade(2.6)} className="mt-6 flex flex-col items-center gap-2">
          <span className="block h-10 w-px bg-champagne/80" style={{ animation: 'scrollcue 2.4s ease-in-out infinite' }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
