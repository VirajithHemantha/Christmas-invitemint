import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

const SPEED = 1.1; // a touch quicker than real time
const OPENING_AT = 6.2; // seconds into the clip: the doors are wide and the light floods in
const FADE_MS = 1100;

/** Santa knocks, the door swings open and golden light floods in; then the party appears. */
export default function DoorReveal({ onOpening, onDone }: { onOpening: () => void; onDone: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [leaving, setLeaving] = useState(false);
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    onOpening();
    setLeaving(true);
    setTimeout(() => {
      document.body.classList.remove('locked');
      onDone();
    }, FADE_MS);
  };

  const [needsTap, setNeedsTap] = useState(false);

  const start = () => {
    const v = video.current;
    if (!v) return;
    // React does not write `muted` as an attribute, and browsers only autoplay muted video
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute('muted', '');
    v.playbackRate = SPEED;
    v.play()
      .then(() => setNeedsTap(false))
      .catch(() => setNeedsTap(true)); // e.g. iOS Low Power Mode: wait for a tap instead of skipping
  };

  useEffect(() => {
    document.body.classList.add('locked');
    start();
    // safety net in case the video stalls or never loads
    const guard = setTimeout(() => video.current && !video.current.paused && finish(), 15000);
    return () => clearTimeout(guard);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[90] overflow-hidden bg-[#2a0408]"
      animate={leaving ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: FADE_MS / 1000, ease: 'easeInOut' }}
    >
      <video
        ref={video}
        src="/xmas/santa-door.mp4"
        poster="/xmas/santa-door-poster.jpg"
        muted
        playsInline
        preload="auto"
        onTimeUpdate={(e) => e.currentTarget.currentTime >= OPENING_AT && finish()}
        onEnded={finish}
        onError={finish}
        onClick={() => needsTap && start()}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {needsTap && (
        <button
          onClick={start}
          className="font-serif absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#f3d48f] bg-[#7a0812]/60 px-7 py-3.5 text-[13px] tracking-[0.3em] text-[#fbe6b0] shadow-[0_0_24px_rgba(255,200,120,0.4)] backdrop-blur-sm"
        >
          KNOCK KNOCK
        </button>
      )}

      {/* warm glow that blooms as the doors open */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(60% 45% at 50% 50%, rgba(255,240,200,0.95), rgba(255,200,110,0.5) 45%, transparent 75%)' }}
        initial={{ opacity: 0 }}
        animate={leaving ? { opacity: [0, 1, 0.6] } : { opacity: 0 }}
        transition={{ duration: FADE_MS / 1000 }}
      />

      <motion.p
        className="font-script pointer-events-none absolute inset-x-0 bottom-[12%] text-center text-6xl text-ivory drop-shadow-[0_2px_18px_rgba(60,0,0,0.9)]"
        initial={{ opacity: 0, y: 12 }}
        animate={leaving ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: leaving ? 0 : 0.6 }}
      >
        Welcome
      </motion.p>

      <button
        onClick={finish}
        className="font-serif absolute right-4 top-[max(1rem,env(safe-area-inset-top))] rounded-full border border-[#f3d48f]/50 bg-black/25 px-4 py-1.5 text-[11px] tracking-[0.3em] text-[#fbe6b0] backdrop-blur-sm"
      >
        SKIP
      </button>
    </motion.div>
  );
}
