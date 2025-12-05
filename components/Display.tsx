import React from 'react';
import { Track, PlayerState } from '../types';
import { formatTime } from '../utils';

interface DisplayProps {
  currentTrack: Track | null;
  currentTime: number;
  duration: number;
  playerState: PlayerState;
  trackIndex: number;
  totalTracks: number;
}

const Display: React.FC<DisplayProps> = ({ 
  currentTrack, 
  currentTime, 
  duration, 
  playerState,
  trackIndex,
  totalTracks
}) => {
  return (
    <div className="w-full bg-[#1c2c2c] p-1 rounded border-2 border-gray-600 shadow-inner mb-4 relative overflow-hidden">
      {/* LCD Glass Glare */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none z-20"></div>
      
      {/* Screen Content */}
      <div className="bg-[#3e5f5f] p-3 rounded-sm text-[#baffde] font-['VT323'] shadow-[inset_0_0_10px_rgba(0,0,0,0.5)] scanline relative h-28 flex flex-col justify-between">
        
        {/* Top Status Bar */}
        <div className="flex justify-between items-end border-b border-[#2d4646] pb-1 mb-1">
           <span className="text-xl animate-pulse">
             {playerState === PlayerState.PLAYING ? "▶ PLAY" : playerState === PlayerState.PAUSED ? "❚❚ PAUSE" : "■ STOP"}
           </span>
           <span className="text-lg">
             {totalTracks > 0 ? `TRK ${trackIndex + 1}/${totalTracks}` : "NO DISC"}
           </span>
        </div>

        {/* Main Track Info Area (Marquee) */}
        <div className="flex-grow flex items-center justify-center overflow-hidden py-1">
          {currentTrack ? (
             <div className="marquee-container w-full text-center">
                <div className="marquee-content text-2xl tracking-wide uppercase">
                  {currentTrack.name} *** {currentTrack.name} ***
                </div>
             </div>
          ) : (
             <span className="text-xl opacity-50 text-center w-full">INSERT TAPE / SELECT FILE</span>
          )}
        </div>

        {/* Bottom Time & Spectrum Placeholder */}
        <div className="flex justify-between items-end mt-1">
          <div className="text-3xl font-bold tracking-widest leading-none">
            {formatTime(currentTime)} <span className="text-sm align-top text-[#7ea0a0]">/ {formatTime(duration)}</span>
          </div>
          
          {/* Fake Spectrum Analyzer */}
          <div className="flex items-end gap-[2px] h-8 opacity-80">
             {[...Array(8)].map((_, i) => (
                <div 
                  key={i} 
                  className={`w-1.5 bg-[#baffde] ${playerState === PlayerState.PLAYING ? 'animate-eq' : ''}`} 
                  style={{ 
                    height: playerState === PlayerState.PLAYING ? 'auto' : '10%',
                    animationDuration: `${0.4 + Math.random() * 0.5}s`,
                    animationDelay: `${Math.random() * 0.5}s`
                  }}
                ></div>
             ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Display;