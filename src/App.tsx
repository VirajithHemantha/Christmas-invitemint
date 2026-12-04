import { useEffect, useState } from 'react';
import Intro from './components/Intro';
import DoorReveal from './components/DoorReveal';
import Snowfall from './components/Snowfall';
import Hero from './components/Hero';
import SaveDate from './components/SaveDate';
import Countdown from './components/Countdown';
import SleighWatermark from './components/SleighWatermark';
import Venue from './components/Venue';
import DressCode from './components/DressCode';
import Rsvp from './components/Rsvp';
import Finale from './components/Finale';
import MusicToggle from './components/MusicToggle';
import RsvpModal from './components/RsvpModal';
import { christmasAudio } from './audio';

type Stage = 'intro' | 'door' | 'open';

export default function App() {
  const [stage, setStage] = useState<Stage>('intro');
  const [heroReady, setHeroReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [rsvpOpen, setRsvpOpen] = useState(false);

  useEffect(() => christmasAudio.subscribe(setPlaying), []);

  return (
    <div className="font-sans relative min-h-screen overflow-x-hidden bg-wine text-ivory">
      <Intro onOpen={() => void christmasAudio.play()} onDone={() => setStage('door')} />
      {stage === 'door' && <DoorReveal onOpening={() => setHeroReady(true)} onDone={() => setStage('open')} />}
      {stage !== 'intro' && <Snowfall />}
      {stage === 'open' && <SleighWatermark />}

      <main className="relative">
        <Hero ready={heroReady} />
        <SaveDate />
        <Countdown />
        <Venue />
        <DressCode />
        <Rsvp onOpen={() => setRsvpOpen(true)} />
        <Finale />
      </main>

      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-40" />
      {stage === 'open' && <MusicToggle playing={playing} onToggle={() => christmasAudio.toggle()} />}
      <RsvpModal isOpen={rsvpOpen} onClose={() => setRsvpOpen(false)} />
    </div>
  );
}
