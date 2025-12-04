import React, { useRef } from 'react';
import { Track } from '../types';

interface PlaylistProps {
  tracks: Track[];
  currentTrackId: string | null;
  onTrackSelect: (index: number) => void;
  onFilesAdded: (files: FileList) => void;
  onRemoveTrack: (id: string, e: React.MouseEvent) => void;
}

const Playlist: React.FC<PlaylistProps> = ({ 
  tracks, 
  currentTrackId, 
  onTrackSelect, 
  onFilesAdded,
  onRemoveTrack
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFilesAdded(e.dataTransfer.files);
    }
  };

  return (
    <div 
      className="w-full md:w-80 h-[500px] bg-gray-200 border-4 border-gray-400 rounded-lg shadow-xl flex flex-col p-2 relative"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {/* Header */}
      <div className="bg-gray-800 text-white p-2 rounded-t font-bold flex justify-between items-center shadow-md mb-2">
        <span>PLAYLIST EDITOR</span>
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="bg-blue-600 hover:bg-blue-500 text-xs px-2 py-1 rounded shadow"
        >
          + ADD
        </button>
      </div>
      
      <input 
        type="file" 
        multiple 
        accept="audio/*" 
        ref={fileInputRef} 
        className="hidden" 
        onChange={(e) => {
          if (e.target.files) onFilesAdded(e.target.files);
        }}
      />

      {/* List */}
      <div className="flex-1 overflow-y-auto retro-scrollbar bg-white border-2 border-gray-400 inset-shadow">
        {tracks.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-400 text-sm p-4 text-center">
            <p className="mb-2">PLAYLIST EMPTY</p>
            <p>DRAG MUSIC FILES HERE</p>
            <p>OR CLICK + ADD</p>
          </div>
        ) : (
          <ul className="text-sm font-['Share_Tech_Mono']">
            {tracks.map((track, index) => (
              <li 
                key={track.id}
                onClick={() => onTrackSelect(index)}
                className={`
                  p-2 border-b border-gray-200 cursor-pointer flex justify-between items-center group
                  ${currentTrackId === track.id ? 'bg-blue-600 text-white' : 'hover:bg-blue-100 text-gray-800'}
                `}
              >
                <div className="truncate w-48">
                  <span className="mr-2 opacity-50 text-xs">{(index + 1).toString().padStart(2, '0')}</span>
                  {track.name}
                </div>
                <button 
                  onClick={(e) => onRemoveTrack(track.id, e)}
                  className={`text-xs hover:text-red-300 px-1 ${currentTrackId === track.id ? 'text-blue-200' : 'text-gray-400'}`}
                  title="Remove"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer Info */}
      <div className="mt-2 text-xs text-gray-500 text-right font-mono">
        {tracks.length} TRACK(S) LOADED
      </div>
    </div>
  );
};

export default Playlist;
