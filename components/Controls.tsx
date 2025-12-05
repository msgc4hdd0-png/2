import React from 'react';
import { PlayerState } from '../types';

interface ControlsProps {
  playerState: PlayerState;
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
  onNext: () => void;
  onPrev: () => void;
}

const ControlButton: React.FC<{ 
  onClick: () => void; 
  label: React.ReactNode; 
  active?: boolean; 
  colorClass?: string;
  size?: 'sm' | 'lg'
}> = ({ onClick, label, active, colorClass = "bg-gray-300", size = 'lg' }) => {
  return (
    <button
      onClick={onClick}
      className={`
        relative overflow-hidden group transition-all duration-75 ease-out
        ${size === 'lg' ? 'w-14 h-14' : 'w-10 h-10'}
        rounded-full 
        ${colorClass}
        border-b-4 border-r-4 border-gray-600
        active:border-b-0 active:border-r-0 active:border-t-2 active:border-l-2 active:translate-y-1 active:translate-x-1 active:scale-95
        shadow-xl
        flex items-center justify-center
        ${active ? 'translate-y-1 translate-x-1 border-t-2 border-l-2 border-b-0 border-r-0 border-gray-600 brightness-90 shadow-inner' : ''}
      `}
    >
       {/* Metallic shine */}
       <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/40 to-transparent pointer-events-none"></div>
       <span className="text-gray-800 font-bold z-10 text-xl drop-shadow-sm">{label}</span>
    </button>
  );
};

const Controls: React.FC<ControlsProps> = ({ playerState, onPlay, onPause, onStop, onNext, onPrev }) => {
  return (
    <div className="flex items-center justify-center gap-4 py-4 bg-gray-800/20 rounded-xl px-4 border border-gray-600/50 shadow-inner backdrop-blur-sm">
      <ControlButton 
        onClick={onPrev} 
        label={<svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M4 4a.5.5 0 0 1 1 0v3.248l6.238-3.635a.5.5 0 0 1 .762.432v7.91a.5.5 0 0 1-.762.432L5 8.752V12a.5.5 0 0 1-1 0V4zm2.5 4l5 2.917v-5.834L6.5 8z"/></svg>} 
        size="sm"
      />
      
      {playerState === PlayerState.PLAYING ? (
        <ControlButton 
          onClick={onPause} 
          label={<svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16"><path d="M5.5 3.5A1.5 1.5 0 0 1 7 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5zm5 0A1.5 1.5 0 0 1 12 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5z"/></svg>}
          active={true}
          colorClass="bg-green-400"
        />
      ) : (
        <ControlButton 
          onClick={onPlay} 
          label={<svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16"><path d="M10.804 8 5 4.633v6.734L10.804 8zm.792-.696a.802.802 0 0 1 0 1.392l-6.363 3.692C4.713 12.69 4 12.345 4 11.692V4.308c0-.653.713-.998 1.233-.696l6.363 3.692z"/></svg>}
          colorClass="bg-green-400"
        />
      )}

      <ControlButton 
        onClick={onStop} 
        label={<svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M5 3.5h6A1.5 1.5 0 0 1 12.5 5v6a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 11V5A1.5 1.5 0 0 1 5 3.5z"/></svg>} 
        size="sm"
        colorClass="bg-red-400"
      />

      <ControlButton 
        onClick={onNext} 
        label={<svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M12.5 4a.5.5 0 0 0-1 0v3.248L5.238 3.613a.5.5 0 0 0-.762.432v7.91a.5.5 0 0 0 .762.432L11.5 8.752V12a.5.5 0 0 0 1 0V4zM5 8l6 3.5V4.5L5 8z"/></svg>} 
        size="sm"
      />
    </div>
  );
};

export default Controls;