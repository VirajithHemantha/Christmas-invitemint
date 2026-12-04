import { invite } from './invite';

type Listener = (playing: boolean) => void;

class ChristmasAudio {
  private audio: HTMLAudioElement | null = null;
  private listeners = new Set<Listener>();
  playing = false;

  private el() {
    if (!this.audio) {
      this.audio = new Audio(invite.music);
      this.audio.loop = true;
      this.audio.volume = 0;
    }
    return this.audio;
  }

  private set(v: boolean) {
    this.playing = v;
    this.listeners.forEach((l) => l(v));
  }

  async play() {
    const a = this.el();
    try {
      await a.play();
      this.set(true);
      // soft fade-in
      const target = 0.5;
      const step = () => {
        if (!this.playing) return;
        a.volume = Math.min(target, a.volume + 0.02);
        if (a.volume < target) requestAnimationFrame(step);
      };
      step();
    } catch {
      this.set(false);
    }
  }

  pause() {
    this.audio?.pause();
    this.set(false);
  }

  toggle() {
    if (this.playing) this.pause();
    else void this.play();
  }

  subscribe(l: Listener) {
    this.listeners.add(l);
    return () => void this.listeners.delete(l);
  }
}

export const christmasAudio = new ChristmasAudio();
