import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface Track {
  id: string;
  title: string;
  artist: string;
  cover: string;
  duration: number;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Drift',
    artist: 'SynthWave AI',
    cover: 'https://picsum.photos/seed/neon1/400/400',
    duration: 180,
  },
  {
    id: '2',
    title: 'Cyber Pulse',
    artist: 'Digital Ghost',
    cover: 'https://picsum.photos/seed/cyber2/400/400',
    duration: 210,
  },
  {
    id: '3',
    title: 'Ether Stream',
    artist: 'Cloud Architect',
    cover: 'https://picsum.photos/seed/ether3/400/400',
    duration: 155,
  },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            handleNext();
            return 0;
          }
          return prev + 0.5;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTrackIndex]);

  const handleTogglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  return (
    <div className="w-full max-w-md bg-cyber-gray/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 border-glow-blue">
      <div className="flex flex-col gap-6">
        {/* Album Art */}
        <div className="relative aspect-square rounded-2xl overflow-hidden group">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentTrack.id}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              src={currentTrack.cover}
              alt={currentTrack.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-cyber-black/60 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
            <div>
              <h3 className="text-xl font-bold glow-blue tracking-tight">{currentTrack.title}</h3>
              <p className="text-white/60 text-sm font-medium">{currentTrack.artist}</p>
            </div>
            <div className="bg-neon-blue/20 p-2 rounded-full backdrop-blur-md">
              <Music className="w-5 h-5 text-neon-blue" />
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col gap-4">
          <div className="relative h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="absolute left-0 top-0 h-full bg-neon-blue"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: "linear" }}
            />
          </div>

          <div className="flex items-center justify-between">
            <button 
              onClick={handlePrev}
              className="p-2 text-white/60 hover:text-white hover:bg-white/5 rounded-full transition-all"
              id="prev-track"
            >
              <SkipBack className="w-6 h-6" />
            </button>
            
            <button
              onClick={handleTogglePlay}
              className="w-16 h-16 bg-neon-blue text-cyber-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(0,242,255,0.4)]"
              id="play-pause"
            >
              {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current translate-x-0.5" />}
            </button>

            <button
              onClick={handleNext}
              className="p-2 text-white/60 hover:text-white hover:bg-white/5 rounded-full transition-all"
              id="next-track"
            >
              <SkipForward className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
            <Volume2 className="w-4 h-4 text-white/40" />
            <div className="h-1 flex-1 bg-white/5 rounded-full">
                <div className="h-full w-2/3 bg-white/20 rounded-full" />
            </div>
        </div>
      </div>
    </div>
  );
};
