import React from 'react';
import { Play, Pause, SkipForward, SkipBack, Heart, Volume2 } from 'lucide-react';
import { useMusic } from '../../contexts/MusicContext';

const MiniPlayer = ({ onExpand }) => {
  const {
    currentSong,
    isPlaying,
    playSong,
    pauseSong,
    resumeSong,
    nextSong,
    previousSong,
    toggleLike,
    likedSongs
  } = useMusic();

  if (!currentSong) return null;

  const handlePlayPause = () => {
    if (isPlaying) {
      pauseSong();
    } else {
      resumeSong();
    }
  };

  return (
    <div className="fixed bottom-20 md:bottom-0 left-0 right-0 bg-gradient-to-r from-gray-900 to-black border-t border-gray-800 p-4 z-40">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Song Info */}
        <div 
          className="flex items-center space-x-3 flex-1 cursor-pointer"
          onClick={onExpand}
        >
          <img
            src={currentSong.albumArt}
            alt={currentSong.title}
            className="w-12 h-12 rounded-lg object-cover shadow-lg"
          />
          <div className="flex-1 min-w-0">
            <h4 className="text-white font-medium text-sm truncate">{currentSong.title}</h4>
            <p className="text-gray-400 text-xs truncate">{currentSong.artist}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => toggleLike(currentSong)}
            className="p-2 rounded-full hover:bg-gray-800/50 transition-colors"
          >
            <Heart 
              size={20} 
              className={`transition-colors ${
                likedSongs.has(currentSong.id) ? 'text-red-500 fill-red-500' : 'text-gray-400'
              }`}
            />
          </button>

          <div className="flex items-center space-x-2">
            <button
              onClick={previousSong}
              className="p-2 rounded-full hover:bg-gray-800/50 transition-colors"
            >
              <SkipBack size={20} className="text-white" />
            </button>

            <button
              onClick={handlePlayPause}
              className="p-3 bg-red-600 rounded-full hover:bg-red-700 transition-colors"
            >
              {isPlaying ? (
                <Pause size={20} className="text-white" />
              ) : (
                <Play size={20} className="text-white ml-1" />
              )}
            </button>

            <button
              onClick={nextSong}
              className="p-2 rounded-full hover:bg-gray-800/50 transition-colors"
            >
              <SkipForward size={20} className="text-white" />
            </button>
          </div>

          <button className="p-2 rounded-full hover:bg-gray-800/50 transition-colors hidden md:block">
            <Volume2 size={20} className="text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MiniPlayer;