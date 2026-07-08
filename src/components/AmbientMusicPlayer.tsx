import React, { useState, useEffect, useRef, ChangeEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Pause, Volume2, VolumeX, Music, SkipForward, ChevronUp, ChevronDown, AlertCircle } from "lucide-react";

interface Track {
  title: string;
  artist: string;
  sources: string[];
}

const HINDI_PLAYLIST: Track[] = [
  {
    title: "Saiyaara (সায়ারা - Original Vocal)",
    artist: "Mohit Chauhan & Tarannum (Ek Tha Tiger)",
    sources: [
      "https://archive.org/download/Saiyaara/04%20-%20Saiyaara%28MyMp3Song.Com%29.mp3",
      "https://archive.org/download/Saiyaara_201809/Saiyaara.mp3",
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    ]
  },
  {
    title: "Tum Hi Ho (তুমিই হো - Original Vocal)",
    artist: "Arijit Singh (Aashiqui 2)",
    sources: [
      "https://archive.org/download/hindinepalisongs/01.%20Tum%20Hi%20Ho%20-%20Aashiqui%202.mp3",
      "https://archive.org/download/Aashiqui22013_201605/01%20-%20Tum%20Hi%20Ho.mp3",
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    ]
  },
  {
    title: "Kesariya (কেসরিয়া - Original Vocal)",
    artist: "Arijit Singh (Brahmāstra)",
    sources: [
      "https://archive.org/download/kesariya-brahmastra/Kesariya%20-%20Brahmastra.mp3",
      "https://archive.org/download/kesariya_202207/Kesariya.mp3",
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    ]
  },
  {
    title: "Kabira (কাবিরা - Original Vocal)",
    artist: "Arijit Singh & Tochi Raina (YJHD)",
    sources: [
      "https://archive.org/download/kabirafullsongyehjawaanihaideewaniranbirkapoordeepikapadukone/_Kabira_Full_Song_Yeh_Jawaani_Hai_Deewani___Ranbir_Kapoor_Deepika_Padukone.mp3",
      "https://archive.org/download/Kabira_201809/Kabira.mp3",
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    ]
  },
  {
    title: "Channa Mereya (চান্না মেরেয়া - Original Vocal)",
    artist: "Arijit Singh (Ae Dil Hai Mushkil)",
    sources: [
      "https://archive.org/download/channa-mereya-ae-dil-hai-mushkil-320-kbps-djmaza.-cool/Channa%20Mereya%20%28Ae%20Dil%20Hai%20Mushkil%29%20-320Kbps%20%5BDJMaza.Cool%5D.mp3",
      "https://archive.org/download/channa-mereya/Channa%20Mereya.mp3",
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    ]
  }
];

export default function AmbientMusicPlayer() {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [currentSourceIndex, setCurrentSourceIndex] = useState<number>(0);
  const [volume, setVolume] = useState<number>(0.5);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showToast, setShowToast] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = HINDI_PLAYLIST[currentTrackIndex];
  const activeUrl = currentTrack.sources[currentSourceIndex] || currentTrack.sources[0];

  // Sync play/pause state when track or state change
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn("Playback blocked or interrupted by browser:", err);
          setIsPlaying(false);
        });
      }
    } else {
      audio.pause();
    }
  }, [isPlaying, currentTrackIndex, currentSourceIndex]);

  // Sync volume/mute
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Listen to track changes - reset source index
  useEffect(() => {
    setCurrentSourceIndex(0);
    setHasError(false);
  }, [currentTrackIndex]);

  // Autoplay helper: start playing on the first click anywhere on page
  useEffect(() => {
    const handleFirstUserInteraction = () => {
      if (!isPlaying) {
        setIsPlaying(true);
        setShowToast(false);
      }
      document.removeEventListener("click", handleFirstUserInteraction);
    };

    document.addEventListener("click", handleFirstUserInteraction);
    return () => document.removeEventListener("click", handleFirstUserInteraction);
  }, [isPlaying]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    setShowToast(false);
  };

  const nextTrack = () => {
    setIsLoading(true);
    setHasError(false);
    setCurrentSourceIndex(0);
    setCurrentTrackIndex((prev) => (prev + 1) % HINDI_PLAYLIST.length);
    setIsPlaying(true);
  };

  const handleVolumeSlider = (e: ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (newVol > 0) setIsMuted(false);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  // Safe fallback to try next mirror if current source fails or takes too long
  const handleAudioError = () => {
    const audio = audioRef.current;
    if (!audio) return;

    const nextSrcIdx = currentSourceIndex + 1;
    if (nextSrcIdx < currentTrack.sources.length) {
      console.warn(`Source ${currentSourceIndex} failed. Trying mirror ${nextSrcIdx}:`, currentTrack.sources[nextSrcIdx]);
      setCurrentSourceIndex(nextSrcIdx);
      setIsLoading(true);
      // Let React update the <audio src={...}> tag, then reload and play
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.load();
          if (isPlaying) {
            audioRef.current.play().catch(() => {});
          }
        }
      }, 50);
    } else {
      console.error("All sources for this track failed to load.");
      setHasError(true);
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-auto">
      {/* HTML5 Audio element */}
      <audio
        ref={audioRef}
        src={activeUrl}
        loop
        onLoadStart={() => {
          setIsLoading(true);
          setHasError(false);
        }}
        onCanPlay={() => setIsLoading(false)}
        onWaiting={() => setIsLoading(true)}
        onError={handleAudioError}
      />

      {/* Autoplay Helper Toast */}
      <AnimatePresence>
        {showToast && !isPlaying && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="glass-panel px-4 py-2.5 rounded-xl border border-violet-500/20 bg-slate-950/90 text-[11px] text-slate-300 shadow-xl flex items-center gap-2 max-w-[260px]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
            </span>
            <span>প্লে করতে যেকোনো স্থানে ক্লিক করুন! 🎵 (Click anywhere to start original songs!)</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Music player Dock */}
      <motion.div 
        layout
        className="glass-panel rounded-2xl border border-white/10 bg-slate-950/80 shadow-[0_20px_50px_rgba(3,7,18,0.8)] backdrop-blur-xl w-72 overflow-hidden flex flex-col transition-all duration-300"
      >
        {/* Compact / Header view */}
        <div className="p-3 flex items-center justify-between border-b border-white/5 bg-white/[0.01]">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-tr from-violet-600 to-cyan-500 text-white shadow-md ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '8s' }}>
              <Music className="w-4 h-4" />
            </div>
            <div className="text-left overflow-hidden">
              <p className="font-sans font-bold text-xs text-white truncate max-w-[140px] leading-tight">
                {currentTrack.title}
              </p>
              <p className="font-mono text-[9px] text-cyan-400/80 truncate leading-none mt-0.5">
                {isLoading ? "Buffering... (বাফার হচ্ছে)" : hasError ? "Error loading track" : currentSourceIndex > 0 ? "Playing (Mirror Stream)" : currentTrack.artist}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Equalizer Wave when playing */}
            {isPlaying && !isLoading && (
              <div className="flex items-end gap-[2px] h-3.5 px-1">
                {[0.6, 1, 0.4, 0.8, 0.5].map((scale, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: ["20%", "100%", "20%"] }}
                    transition={{
                      duration: 0.6 + i * 0.1,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="w-[2px] bg-cyan-400 rounded-full"
                    style={{ height: `${scale * 100}%` }}
                  />
                ))}
              </div>
            )}

            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 rounded-md hover:bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Playback Controls Row */}
        <div className="p-3 flex items-center justify-between gap-2">
          {/* Play/Pause Button */}
          <button
            onClick={togglePlay}
            className={`w-9 h-9 rounded-xl flex items-center justify-center text-white transition-all duration-300 cursor-pointer ${
              isPlaying 
                ? "bg-amber-500 hover:bg-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.3)]" 
                : "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-[0_0_15px_rgba(124,58,237,0.3)]"
            }`}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white translate-x-[1px]" />}
          </button>

          {/* Next Button */}
          <button
            onClick={nextTrack}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all cursor-pointer"
            title="Next song"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>

          {/* Volume Control widget */}
          <div className="flex items-center gap-1.5 flex-1 max-w-[120px]">
            <button 
              onClick={toggleMute} 
              className="text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              {isMuted || volume === 0 ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeSlider}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Expandable playlist / detail view */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="border-t border-white/5 bg-slate-950/60"
            >
              <div className="p-3 text-[10px] font-mono text-slate-500 tracking-wider uppercase flex justify-between items-center">
                <span>Select Original Song (গান সিলেক্ট করুন)</span>
                {currentSourceIndex > 0 && <span className="text-cyan-400 text-[9px] animate-pulse">Mirror Active</span>}
              </div>
              <div className="max-h-40 overflow-y-auto px-2 pb-3 flex flex-col gap-1">
                {HINDI_PLAYLIST.map((track, index) => {
                  const isActive = index === currentTrackIndex;
                  return (
                    <button
                      key={index}
                      onClick={() => {
                        setIsLoading(true);
                        setHasError(false);
                        setCurrentTrackIndex(index);
                        setIsPlaying(true);
                      }}
                      className={`w-full text-left p-2 rounded-lg flex items-center justify-between text-xs transition-all cursor-pointer ${
                        isActive 
                          ? "bg-violet-500/10 border border-violet-500/20 text-violet-300 font-semibold" 
                          : "hover:bg-white/5 border border-transparent text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <div className="truncate max-w-[210px]">
                        <p className="truncate leading-tight font-sans">{track.title}</p>
                        <p className="text-[9px] text-slate-500 font-mono mt-0.5 truncate">{track.artist}</p>
                      </div>
                      {isActive && isPlaying && (
                        <div className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-ping" />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
