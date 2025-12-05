import React from 'react';
import { PlayerState } from '../types';

interface CassetteWindowProps {
  playerState: PlayerState;
}

const CassetteWindow: React.FC<CassetteWindowProps> = ({ playerState }) => {
  const isSpinning = playerState === PlayerState.PLAYING;

  return (
    <div className="relative w-full h-48 bg-gray-900 rounded-lg overflow-hidden border-4 border-gray-600 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] flex items-center justify-center group">
      {/* Tape Housing Background */}
      <div className="absolute inset-0 bg-neutral-800 opacity-90"></div>
      
      {/* Tape Sticker Area */}
      <div className="relative w-[90%] h-[80%] bg-[#e0e0e0] rounded-md shadow-md flex flex-col items-center justify-between py-2 px-4 overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/cardboard-flat.png')]">
        {/* Top Strip */}
        <div className="w-full h-8 bg-gradient-to-r from-orange-600 to-orange-500 rounded-sm mb-1 flex items-center px-2 shadow-sm border border-orange-700/20">
           <span className="text-xs font-bold text-black uppercase tracking-widest drop-shadow-sm">Super Bass 90</span>
           <span className="ml-auto text-[8px] font-mono text-orange-900">Hi-Fidelity</span>
        </div>
        
        {/* Reels Window */}
        <div className="w-[80%] h-20 bg-gray-800/10 rounded-full border-2 border-gray-400/50 relative flex items-center justify-between px-4 overflow-hidden z-10 backdrop-blur-[1px]">
          {/* Tape between reels */}
          <div className="absolute top-1/2 left-0 w-full h-12 -mt-6 bg-amber-900 opacity-80 z-0 transform scale-x-110"></div>
          
          {/* Left Reel */}
          <div className={`relative w-12 h-12 bg-white rounded-full border-4 border-gray-300 z-10 flex items-center justify-center shadow-md ${isSpinning ? 'animate-[spin_2s_linear_infinite]' : ''}`}>
             <div className="w-2 h-2 bg-black rounded-full"></div>
             <div className="absolute w-full h-1 bg-gray-300 rotate-0"></div>
             <div className="absolute w-full h-1 bg-gray-300 rotate-90"></div>
             <div className="absolute w-full h-1 bg-gray-300 rotate-45"></div>
             <div className="absolute w-full h-1 bg-gray-300 -rotate-45"></div>
          </div>

          {/* Right Reel */}
          <div className={`relative w-12 h-12 bg-white rounded-full border-4 border-gray-300 z-10 flex items-center justify-center shadow-md ${isSpinning ? 'animate-[spin_2s_linear_infinite]' : ''}`}>
             <div className="w-2 h-2 bg-black rounded-full"></div>
             <div className="absolute w-full h-1 bg-gray-300 rotate-0"></div>
             <div className="absolute w-full h-1 bg-gray-300 rotate-90"></div>
             <div className="absolute w-full h-1 bg-gray-300 rotate-45"></div>
             <div className="absolute w-full h-1 bg-gray-300 -rotate-45"></div>
          </div>
        </div>

        {/* Bottom Text */}
        <div className="w-full flex justify-between items-end mt-1 px-2">
          <p className="text-[10px] text-gray-500 font-mono">SIDE A</p>
          <div className="flex gap-1">
             <div className="w-4 h-4 border border-gray-400 rounded-sm"></div>
             <div className="w-4 h-4 border border-gray-400 rounded-sm"></div>
          </div>
          <p className="text-[10px] text-gray-500 font-mono">STEREO</p>
        </div>
      </div>

      {/* Glass Reflection */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-white/10 to-transparent pointer-events-none rounded-lg"></div>
    </div>
  );
};

export default CassetteWindow;