import React, { useState, useEffect } from 'react';
import { 
  Play, Pause, SkipForward, SkipBack, Heart, Volume2, 
  ChevronDown, Shuffle, Repeat, MoreHorizontal, Share,
  Monitor, Smartphone, Music2
} from 'lucide-react';
import { useMusic } from '../../contexts/MusicContext';

const FullPlayer = ({ onCollapse }) => {
  const {
    currentSong,
    isPlaying,
    playSong,
    pauseSong,
    resumeSong,
    nextSong,
    previousSong,
    toggleShuffle,
    toggleRepeat,
    toggleLike,
    likedSongs,
    isShuffled,
    repeatMode,
    progress,
    setProgress,
    volume,
    setVolume,
    showLyrics,
    setShowLyrics
  } = useMusic();

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (currentSong) {
      const [minutes, seconds] = currentSong.duration.split(':').map(Number);
      setDuration(minutes * 60 + seconds);
    }
  }, [currentSong]);

  if (!currentSong) return null;

  const handlePlayPause = () => {
    if (isPlaying) {
      pauseSong();
    } else {
      resumeSong();
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-gray-900 via-black to-black z-50 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-gray-800">
        <button
          onClick={onCollapse}
          className="p-2 rounded-full hover:bg-gray-800/50 transition-colors"
        >
          <ChevronDown size={24} className="text-white" />
        </button>
        
        <div className="text-center">
          <p className="text-gray-400 text-sm">Playing from playlist</p>
          <p className="text-white font-medium">Your Liked Songs</p>
        </div>

        <button className="p-2 rounded-full hover:bg-gray-800/50 transition-colors">
          <MoreHorizontal size={24} className="text-white" />
        </button>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center p-8">
        {/* Album Art */}
        <div className="relative mb-8">
          <img
            src={currentSong.albumArt}
            alt={currentSong.title}
            className="w-80 h-80 rounded-2xl object-cover shadow-2xl"
          />
          {isPlaying && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl">
              <div className="absolute bottom-4 right-4 w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Music2 size={24} className="text-red-400 animate-pulse" />
              </div>
            </div>
          )}
        </div>

        {/* Song Info */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-white mb-2">{currentSong.title}</h1>
          <p className="text-xl text-gray-400">{currentSong.artist}</p>
        </div>

        {/* Progress Bar */}
        <div className="w-full max-w-md mb-8">
          <div className="relative">
            <input
              type="range"
              min="0"
              max={duration}
              value={currentTime}
              onChange={(e) => setCurrentTime(Number(e.target.value))}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
            />
          </div>
          <div className="flex justify-between text-sm text-gray-400 mt-2">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-8 mb-8">
          <button
            onClick={toggleShuffle}
            className={`p-2 rounded-full transition-colors ${
              isShuffled ? 'text-red-500' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Shuffle size={24} />
          </button>

          <button
            onClick={previousSong}
            className="p-3 rounded-full hover:bg-gray-800/50 transition-colors"
          >
            <SkipBack size={32} className="text-white" />
          </button>

          <button
            onClick={handlePlayPause}
            className="p-6 bg-red-600 rounded-full hover:bg-red-700 transition-colors shadow-lg hover:shadow-red-500/25"
          >
            {isPlaying ? (
              <Pause size={40} className="text-white" />
            ) : (
              <Play size={40} className="text-white ml-1" />
            )}
          </button>

          <button
            onClick={nextSong}
            className="p-3 rounded-full hover:bg-gray-800/50 transition-colors"
          >
            <SkipForward size={32} className="text-white" />
          </button>

          <button
            onClick={toggleRepeat}
            className={`p-2 rounded-full transition-colors ${
              repeatMode !== 'none' ? 'text-red-500' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Repeat size={24} />
            {repeatMode === 'one' && (
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            )}
          </button>
        </div>

        {/* Additional Controls */}
        <div className="flex items-center space-x-6">
          <button
            onClick={() => toggleLike(currentSong)}
            className={`p-2 rounded-full transition-colors ${
              likedSongs.has(currentSong.id) 
                ? 'text-red-500' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Heart size={24} className={likedSongs.has(currentSong.id) ? 'fill-red-500' : ''} />
          </button>

          <button className="p-2 rounded-full hover:bg-gray-800/50 transition-colors">
            <Share size={24} className="text-gray-400 hover:text-white transition-colors" />
          </button>

          <div className="flex items-center space-x-2">
            <Volume2 size={24} className="text-gray-400" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-20 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
            />
          </div>

          <button className="p-2 rounded-full hover:bg-gray-800/50 transition-colors">
            <Monitor size={24} className="text-gray-400 hover:text-white transition-colors" />
          </button>
        </div>

        {/* Lyrics Toggle */}
        <button
          onClick={() => setShowLyrics(!showLyrics)}
          className="mt-6 px-6 py-2 bg-gray-800/50 rounded-full text-gray-400 hover:text-white hover:bg-gray-800 transition-all duration-200"
        >
          {showLyrics ? 'Hide Lyrics' : 'Show Lyrics'}
        </button>
      </div>
    </div>
  );
};

export default FullPlayer;