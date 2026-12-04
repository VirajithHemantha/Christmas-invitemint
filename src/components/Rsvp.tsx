import { motion } from 'motion/react';
import { invite } from '../invite';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Rsvp({ onOpen }: { onOpen: () => void }) {
  return (
    <section id="rsvp" className="bg-velvet relative overflow-hidden px-5 pb-24 pt-28 text-center">
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.94 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.5, ease }}
        className="relative z-10 mx-auto w-[min(90vw,420px)]"
      >
        {/* the garland frame, as a card */}
        <div className="relative aspect-[2/3] overflow-hidden rounded-[22px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.95),0_0_60px_-10px_rgba(255,170,90,0.35)]">
          <img src="/xmas/red-frame.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-[16%_17%] rounded-xl bg-[radial-gradient(closest-side,rgba(60,4,10,0.55),transparent)]" />

          <div className="relative flex h-full flex-col items-center justify-center px-[19%]">
            <p className="eyebrow !text-[9px] !tracking-[0.32em] text-champagne">Kindly reply by</p>
            <p className="font-serif text-lg italic text-ivory/90">{invite.rsvpBy}</p>
            <span className="my-4 h-px w-12 bg-gradient-to-r from-transparent via-champagne to-transparent" />
            <h3 className="font-script text-[clamp(2.1rem,9.5vw,3rem)] leading-[1.1] text-ivory drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
              Will you join us?
            </h3>
            <motion.button
              type="button"
              onClick={onOpen}
              whileTap={{ scale: 0.95 }}
              className="btn-solid eyebrow mt-6 rounded-full px-10 py-3.5 !text-[11px] !font-semibold"
            >
              RSVP
            </motion.button>
          </div>
        </div>

        {/* glitter bow on top */}
        <motion.img
          src="/xmas/bow.webp"
          alt=""
          initial={{ y: -40, opacity: 0, rotate: -12 }}
          whileInView={{ y: 0, opacity: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 80, damping: 9, delay: 0.6 }}
          className="pointer-events-none absolute -top-16 left-1/2 w-40 -translate-x-1/2 drop-shadow-[0_12px_18px_rgba(0,0,0,0.6)]"
        />
      </motion.div>

      <p className="font-serif relative z-10 mt-10 text-base italic text-ivory/65">
        Questions?{' '}
        <a href={`tel:${invite.coordinatorPhone}`} className="text-champagne underline decoration-champagne/40 underline-offset-4">
          {invite.coordinatorName}
        </a>{' '}
        ·{' '}
        <a
          href={`https://wa.me/${invite.coordinatorWhatsApp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-champagne underline decoration-champagne/40 underline-offset-4"
        >
          WhatsApp
        </a>
      </p>
    </section>
  );
}
