import { useEffect, useRef, useState } from 'react';

const PAUSE_MS = 14000; // quiet time between flights

/**
 * The golden sleigh video, blended with `screen` so its dark sky disappears and
 * only the glowing sleigh and stardust drift across the page now and then.
 *
 * It sits at z-5: above section backgrounds, below section text (z-10), and it is
 * clipped so it never shows over the hero (#hero) or the closing <footer>.
 */
export default function SleighWatermark() {
  const ref = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);

  // Fly, fade, rest, repeat.
  useEffect(() => {
    const v = ref.current!;
    let timer: ReturnType<typeof setTimeout>;

    const fly = () => {
      v.currentTime = 0;
      v.play()
        .then(() => setVisible(true))
        .catch(() => {});
    };
    const onTime = () => {
      if (v.duration && v.currentTime > v.duration - 1.4) setVisible(false);
    };
    const onEnded = () => {
      setVisible(false);
      timer = setTimeout(fly, PAUSE_MS);
    };

    v.addEventListener('timeupdate', onTime);
    v.addEventListener('ended', onEnded);
    timer = setTimeout(fly, 2500);
    return () => {
      clearTimeout(timer);
      v.removeEventListener('timeupdate', onTime);
      v.removeEventListener('ended', onEnded);
    };
  }, []);

  // Keep it between the bottom of the hero and the top of the footer.
  useEffect(() => {
    const v = ref.current!;
    const hero = document.getElementById('hero');
    const footer = document.querySelector('main footer');
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const top = Math.min(vh, Math.max(0, hero?.getBoundingClientRect().bottom ?? 0));
      const bottom = Math.min(vh, Math.max(0, vh - (footer?.getBoundingClientRect().top ?? vh)));
      v.style.clipPath = `inset(${top}px 0 ${bottom}px 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <video
      ref={ref}
      aria-hidden
      src="/xmas/sleigh-night.mp4"
      muted
      playsInline
      preload="auto"
      className="pointer-events-none fixed inset-0 z-[5] h-full w-full object-cover transition-opacity duration-[1400ms] ease-in-out"
      style={{
        mixBlendMode: 'screen',
        filter: 'brightness(0.95) contrast(1.7) saturate(1.2)',
        opacity: visible ? 0.55 : 0,
      }}
    />
  );
}
