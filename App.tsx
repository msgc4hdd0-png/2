import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Track, PlayerState } from './types';
import { generateId } from './utils';
import Display from './components/Display';
import Controls from './components/Controls';
import CassetteWindow from './components/CassetteWindow';
import Playlist from './components/Playlist';

const App: React.FC = () => {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(-1);
  const [playerState, setPlayerState] = useState<PlayerState>(PlayerState.STOPPED);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(0.5);
  
  const audioRef = useRef<HTMLAudioElement>(null);

  // Initialize audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Handle track loading when index changes
  useEffect(() => {
    if (currentTrackIndex >= 0 && currentTrackIndex < tracks.length) {
      if (audioRef.current) {
        audioRef.current.src = tracks[currentTrackIndex].url;
        audioRef.current.load();
        
        // Auto play if we were playing or if it's a new selection
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => setPlayerState(PlayerState.PLAYING))
            .catch(error => {
              console.error("Auto-play prevented", error);
              setPlayerState(PlayerState.STOPPED);
            });
        }
      }
    } else {
       // Stop if invalid index
       if (audioRef.current) {
         audioRef.current.pause();
         audioRef.current.currentTime = 0;
       }
       setPlayerState(PlayerState.STOPPED);
    }
  }, [currentTrackIndex, tracks]); // Note: tracks dependency in case playlist changes drastically but index remains

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      // Fallback duration update if not set on load
      if (!isNaN(audioRef.current.duration) && audioRef.current.duration !== Infinity) {
        setDuration(audioRef.current.duration);
      }
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleTrackEnded = () => {
    handleNext();
  };

  const handlePlay = () => {
    if (audioRef.current && tracks.length > 0) {
      if (currentTrackIndex === -1) {
        setCurrentTrackIndex(0); // Start from beginning if nothing selected
      } else {
        audioRef.current.play();
        setPlayerState(PlayerState.PLAYING);
      }
    }
  };

  const handlePause = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setPlayerState(PlayerState.PAUSED);
    }
  };

  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setPlayerState(PlayerState.STOPPED);
    }
  };

  const handleNext = useCallback(() => {
    if (tracks.length === 0) return;
    setCurrentTrackIndex(prev => {
      const next = prev + 1;
      return next < tracks.length ? next : 0; // Loop to start
    });
  }, [tracks.length]);

  const handlePrev = () => {
    if (tracks.length === 0) return;
    
    // If we are more than 3 seconds in, restart track
    if (audioRef.current && audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0;
      return;
    }

    setCurrentTrackIndex(prev => {
      const next = prev - 1;
      return next >= 0 ? next : tracks.length - 1; // Loop to end
    });
  };

  const handleFilesAdded = (fileList: FileList) => {
    const newTracks: Track[] = Array.from(fileList).map(file => ({
      id: generateId(),
      file,
      name: file.name.replace(/\.[^/.]+$/, ""), // remove extension
      url: URL.createObjectURL(file)
    }));

    setTracks(prev => [...prev, ...newTracks]);
    
    // If nothing is playing, ready the first new track
    if (currentTrackIndex === -1 && newTracks.length > 0) {
        // Don't auto play immediately on drop, let user press play
        setCurrentTrackIndex(0); 
        // We need to prevent the useEffect from auto-playing in this specific "init" case, 
        // but for simplicity in this prompt, auto-play on load is acceptable behavior for music players.
        // If we wanted to avoid it, we'd need an `autoPlay` state flag.
    }
  };

  const handleRemoveTrack = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const trackToRemoveIndex = tracks.findIndex(t => t.id === id);
    if (trackToRemoveIndex === -1) return;

    // Revoke URL to free memory
    URL.revokeObjectURL(tracks[trackToRemoveIndex].url);

    setTracks(prev => prev.filter(t => t.id !== id));
    
    // Adjust index if necessary
    if (trackToRemoveIndex === currentTrackIndex) {
       handleStop(); // Stop if we removed current
       setCurrentTrackIndex(-1);
    } else if (trackToRemoveIndex < currentTrackIndex) {
       setCurrentTrackIndex(prev => prev - 1);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  return (
    <div className="min-h-screen bg-[#111] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900 via-gray-900 to-black"></div>
      <div className="absolute inset-0 z-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30"></div>

      {/* Main Container */}
      <div className="z-10 flex flex-col md:flex-row gap-8 items-start justify-center max-w-6xl w-full">
        
        {/* PLAYER UNIT */}
        <div className="relative w-full md:w-[450px] bg-gradient-to-b from-gray-200 via-gray-300 to-gray-400 rounded-[30px] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_2px_5px_rgba(255,255,255,0.8)] border-4 border-gray-500">
           
           {/* Top branding / decorative screws */}
           <div className="flex justify-between items-center mb-4 px-2">
              <div className="w-3 h-3 rounded-full bg-gray-400 border border-gray-600 shadow-[inset_1px_1px_2px_rgba(0,0,0,0.5)]"></div>
              <div className="text-gray-600 font-bold italic tracking-widest text-lg drop-shadow-sm select-none">
                CYBER<span className="text-blue-600">DECK</span> 2000
              </div>
              <div className="w-3 h-3 rounded-full bg-gray-400 border border-gray-600 shadow-[inset_1px_1px_2px_rgba(0,0,0,0.5)]"></div>
           </div>

           {/* Cassette Area */}
           <CassetteWindow playerState={playerState} />

           {/* Mid Section: Logo & Seek Bar */}
           <div className="my-6">
              <Display 
                currentTrack={tracks[currentTrackIndex] || null} 
                currentTime={currentTime} 
                duration={duration} 
                playerState={playerState}
                trackIndex={currentTrackIndex}
                totalTracks={tracks.length}
              />
              
              {/* Seek Slider */}
              <div className="relative h-6 w-full flex items-center gap-2">
                 <span className="text-[10px] font-bold text-gray-600">POS</span>
                 <input 
                    type="range" 
                    min="0" 
                    max={duration || 0} 
                    value={currentTime} 
                    onChange={handleSeek}
                    className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-blue-600 border border-gray-500 shadow-inner"
                 />
              </div>
           </div>

           {/* Controls Section */}
           <Controls 
             playerState={playerState}
             onPlay={handlePlay}
             onPause={handlePause}
             onStop={handleStop}
             onNext={handleNext}
             onPrev={handlePrev}
           />

           {/* Volume Dial (Horizontal Slider for ease) */}
           <div className="mt-6 flex items-center justify-between bg-gray-700/10 p-2 rounded-full shadow-inner border border-white/20">
              <svg className="w-4 h-4 text-gray-600 ml-2" fill="currentColor" viewBox="0 0 16 16"><path d="M11.536 14.01A8.473 8.473 0 0 1 8 15a8.485 8.485 0 0 1-8-8C0 3.134 3.134 0 7 0c3.866 0 7 3.134 7 7a8.47 8.47 0 0 1-.99 3.96l-1.92-1.92a6.47 6.47 0 0 0 1.18-3.77c0-3.31-2.69-6-6-6S1.25 3.94 1.25 7.25c0 3.31 2.69 6 6 6 1.66 0 3.18-.67 4.28-1.76l1.92 1.92zM7 5.5a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5z"/></svg>
              <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.01" 
                value={volume} 
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-3/4 h-1 bg-gray-400 appearance-none rounded cursor-pointer accent-gray-800"
              />
              <span className="text-xs font-mono font-bold text-gray-600 mr-2 w-8 text-right">{Math.round(volume * 100)}%</span>
           </div>

           {/* Bottom decorative vent */}
           <div className="mt-6 flex justify-center gap-2">
             {[...Array(6)].map((_, i) => (
               <div key={i} className="w-8 h-1 bg-gray-400 rounded-full shadow-[inset_1px_1px_1px_rgba(0,0,0,0.3)]"></div>
             ))}
           </div>
        </div>

        {/* PLAYLIST UNIT */}
        <Playlist 
          tracks={tracks} 
          currentTrackId={tracks[currentTrackIndex]?.id || null} 
          onTrackSelect={setCurrentTrackIndex}
          onFilesAdded={handleFilesAdded}
          onRemoveTrack={handleRemoveTrack}
        />

      </div>

      {/* Hidden Audio Element */}
      <audio 
        ref={audioRef} 
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleTrackEnded}
      />
    </div>
  );
};

export default App;
