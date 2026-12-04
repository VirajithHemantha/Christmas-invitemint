export default function MusicToggle({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? 'Pause music' : 'Play music'}
      className="fixed right-4 top-4 z-50 flex h-10 w-10 items-center justify-center gap-[3px] rounded-full border border-champagne/40 bg-ink/40 backdrop-blur-md transition hover:border-champagne"
    >
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="block w-[2px] rounded-full bg-champagne"
          style={{
            height: 14,
            transform: playing ? undefined : 'scaleY(0.25)',
            animation: playing ? `eq ${0.7 + i * 0.18}s ease-in-out ${-i * 0.2}s infinite` : 'none',
          }}
        />
      ))}
    </button>
  );
}
