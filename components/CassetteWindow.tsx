import React from 'react';
import { PlayerState } from '../types';

interface CassetteWindowProps {
  playerState: PlayerState;
}

const CassetteWindow: React.FC<CassetteWindowProps> = ({ playerState }) => {
  const isSpinning = playerState === PlayerState.PLAYING;

  return (
    <div className="relative w-full h-48 bg-gray-900 rounded-lg overflow-hidden border-4 border-gray-600 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] flex items-center justify-center">
      {/* Tape Housing Background */}
      <div className="absolute inset-0 bg-neutral-800 opacity-90"></div>
      
      {/* Tape Sticker Area */}
      <div className="relative w-[90%] h-[80%] bg-[#e0e0e0] rounded-md shadow-md flex flex-col items-center justify-between py-2 px-4 overflow-hidden">
        {/* Top Strip */}
        <div className="w-full h-8 bg-orange-500 rounded-sm mb-1 flex items-center px-2">
           <span className="text-xs font-bold text-black uppercase tracking-widest">Super Bass 90</span>
        </div>
        
        {/* Reels Window */}
        <div className="w-[80%] h-20 bg-transparent rounded-full border-2 border-gray-400 relative flex items-center justify-between px-4 overflow-hidden z-10">
          {/* Tape between reels */}
          <div className="absolute top-1/2 left-0 w-full h-12 -mt-6 bg-amber-900 opacity-80 z-0 transform scale-x-110"></div>
          
          {/* Left Reel */}
          <div className={`relative w-12 h-12 bg-white rounded-full border-4 border-gray-300 z-10 flex items-center justify-center ${isSpinning ? 'animate-[spin_3s_linear_infinite]' : ''}`}>
             <div className="w-2 h-2 bg-black rounded-full"></div>
             <div className="absolute w-full h-1 bg-gray-300 rotate-0"></div>
             <div className="absolute w-full h-1 bg-gray-300 rotate-90"></div>
             {/* Spindles */}
             <div className="absolute w-8 h-8 border-2 border-dashed border-gray-400 rounded-full"></div>
          </div>

          {/* Right Reel */}
          <div className={`relative w-12 h-12 bg-white rounded-full border-4 border-gray-300 z-10 flex items-center justify-center ${isSpinning ? 'animate-[spin_3s_linear_infinite]' : ''}`}>
             <div className="w-2 h-2 bg-black rounded-full"></div>
             <div className="absolute w-full h-1 bg-gray-300 rotate-0"></div>
             <div className="absolute w-full h-1 bg-gray-300 rotate-90"></div>
             <div className="absolute w-8 h-8 border-2 border-dashed border-gray-400 rounded-full"></div>
          </div>
        </div>

        {/* Bottom Text */}
        <div className="w-full text-center mt-1">
          <p className="text-[10px] text-gray-500 font-mono">SIDE A / STEREO</p>
        </div>
      </div>

      {/* Glass Reflection */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none"></div>
    </div>
  );
};

export default CassetteWindow;
