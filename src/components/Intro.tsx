import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LightTree } from './LightTree';
import { invite } from '../invite';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Intro({ onOpen, onDone }: { onOpen: () => void; onDone: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const tree = useRef<LightTree | null>(null);
  const [phase, setPhase] = useState<'gather' | 'ready' | 'burst' | 'gone'>('gather');

  useEffect(() => {
    document.body.classList.add('locked');
    tree.current = new LightTree(canvas.current!, { centerY: 0.4 });
    const t = setTimeout(() => setPhase('ready'), 2600);
    return () => {
      clearTimeout(t);
      tree.current?.destroy();
    };
  }, []);

  const open = () => {
    if (phase === 'burst' || phase === 'gone') return;
    onOpen();
    tree.current?.burst();
    setPhase('burst');
    setTimeout(() => {
      setPhase('gone');
      document.body.classList.remove('locked');
      onDone();
      setTimeout(() => tree.current?.destroy(), 1100);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {phase !== 'gone' && (
        <motion.div
          key="intro"
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          onClick={phase === 'ready' ? open : undefined}
          className="fixed inset-0 z-[100] overflow-hidden"
          style={{ background: 'radial-gradient(90% 60% at 50% 40%, #3a0a0e 0%, #1a0306 60%, #0e0203 100%)' }}
        >
          <canvas ref={canvas} className="absolute inset-0 h-full w-full" />

          <motion.div
            animate={phase === 'burst' ? { opacity: 0, y: 30, filter: 'blur(10px)' } : {}}
            transition={{ duration: 0.6 }}
            className="absolute inset-x-0 bottom-0 flex flex-col items-center px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-center"
          >
            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.9em' }}
              animate={{ opacity: 1, letterSpacing: '0.42em' }}
              transition={{ delay: 1.2, duration: 2, ease }}
              className="eyebrow text-champagne/80"
            >
              {invite.eyebrow}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 1.6, duration: 1.8, ease }}
              className="font-serif mt-3 text-[3.4rem] font-light italic leading-none text-ivory sm:text-7xl"
            >
              {invite.eventName}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2, duration: 1.4 }}
              className="font-serif mt-3 text-lg tracking-[0.3em] text-champagne"
            >
              {invite.dateShort}
            </motion.p>

            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                open();
              }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.7, duration: 1, ease }}
              whileTap={{ scale: 0.96 }}
              className="btn-line eyebrow mt-9 rounded-full px-9 py-4 !text-[11px]"
            >
              Open invitation
            </motion.button>
          </motion.div>

          {/* warm flash as the lights rush past */}
          <motion.div
            className="pointer-events-none absolute inset-0"
            style={{ background: 'radial-gradient(circle at 50% 40%, #fff6e2 0%, #f3cf8a 35%, rgba(11,8,7,0) 75%)' }}
            initial={{ opacity: 0 }}
            animate={phase === 'burst' ? { opacity: [0, 0, 0.95, 0] } : { opacity: 0 }}
            transition={{ duration: 1.5, times: [0, 0.35, 0.7, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
