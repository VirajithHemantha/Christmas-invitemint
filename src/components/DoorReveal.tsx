import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

/** The red front door, split down the middle, swings open onto the party. */
export default function DoorReveal({ onOpening, onDone }: { onOpening: () => void; onDone: () => void }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.add('locked');
    const a = setTimeout(() => {
      setOpen(true);
      onOpening();
    }, 1300);
    const b = setTimeout(() => {
      document.body.classList.remove('locked');
      onDone();
    }, 3900);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" style={{ perspective: '1400px' }}>
      {/* warm light spilling through the gap */}
      <motion.div
        className="absolute inset-y-0 left-1/2 w-[70vw] -translate-x-1/2"
        style={{ background: 'radial-gradient(closest-side, rgba(255,236,190,0.95), rgba(255,190,90,0.5) 40%, transparent)' }}
        initial={{ opacity: 0, scaleX: 0.05 }}
        animate={open ? { opacity: [0, 1, 0], scaleX: [0.05, 1, 1.6] } : {}}
        transition={{ duration: 2.2, times: [0, 0.35, 1] }}
      />

      {(['left', 'right'] as const).map((side) => (
        <motion.div
          key={side}
          className="absolute top-0 h-full w-1/2 overflow-hidden"
          style={{ [side]: 0, transformOrigin: side === 'left' ? 'left center' : 'right center' }}
          initial={{ rotateY: 0, opacity: 1 }}
          animate={open ? { rotateY: side === 'left' ? -105 : 105, opacity: [1, 1, 0] } : {}}
          transition={{ duration: 2.4, ease: [0.7, 0, 0.3, 1], opacity: { duration: 2.4, times: [0, 0.8, 1] } }}
        >
          <img
            src="/xmas/door.webp"
            alt=""
            className="absolute top-0 h-full w-[100vw] max-w-none object-cover"
            style={{ [side]: 0 }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(${side === 'left' ? 90 : 270}deg, transparent 75%, rgba(0,0,0,0.45))`,
            }}
          />
        </motion.div>
      ))}

      {/* a gentle welcome before the doors part */}
      <motion.p
        className="font-script absolute inset-x-0 top-[66%] text-center text-6xl text-ivory drop-shadow-[0_2px_18px_rgba(0,0,0,0.9)]"
        initial={{ opacity: 0, y: 10 }}
        animate={open ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
        transition={{ duration: open ? 0.5 : 1 }}
      >
        Welcome
      </motion.p>
    </div>
  );
}
