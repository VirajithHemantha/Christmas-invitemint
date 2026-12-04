import { useState } from 'react';
import { motion } from 'motion/react';
import { invite } from '../invite';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Finale() {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    const text = `You're invited to ${invite.eventName} ✨\n${invite.dateLong} · ${invite.time}\n`;
    if (navigator.share) {
      try {
        await navigator.share({ title: invite.eventName, text, url });
        return;
      } catch {
        return;
      }
    }
    await navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer className="relative h-[100svh] min-h-[620px] overflow-hidden bg-wine">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/xmas/santa-moon.mp4"
        poster="/xmas/santa-moon.webp"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#2a0408] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#05060c] via-[#05060c]/80 to-transparent" />

      <div className="relative z-10 flex h-full flex-col items-center justify-end px-6 pb-[max(3rem,env(safe-area-inset-bottom))] text-center">
        <motion.p
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease }}
          className="font-script text-[clamp(3.6rem,17vw,7rem)] leading-none text-ivory drop-shadow-[0_0_30px_rgba(255,220,160,0.35)]"
        >
          Merry Christmas
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.6 }}
          className="font-serif mt-4 text-lg italic text-ivory/75"
        >
          we can’t wait to celebrate with you
        </motion.p>
        <motion.button
          type="button"
          onClick={share}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
          className="btn-line eyebrow mt-9 rounded-full px-8 py-3.5"
        >
          {copied ? 'Link copied' : 'Share the invitation'}
        </motion.button>
        <p className="eyebrow mt-10 !text-[8px] text-ivory/35">
          {invite.host} · {invite.year}
        </p>
      </div>
    </footer>
  );
}
