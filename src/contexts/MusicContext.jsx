import React, { createContext, useState, useContext, useRef } from 'react';
import { musicDatabase } from '../data/musicDatabase';

const MusicContext = createContext();

export const useMusic = () => {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return context;
};

export const MusicProvider = ({ children }) => {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState('none'); // none, one, all
  const [showLyrics, setShowLyrics] = useState(false);
  const [likedSongs, setLikedSongs] = useState(new Set());
  const [playlists, setPlaylists] = useState([]);
  const [recentlyPlayed, setRecentlyPlayed] = useState([]);
  const audioRef = useRef(new Audio());

  const playSong = (song, newQueue = null) => {
    if (newQueue) {
      setQueue(newQueue);
      setCurrentIndex(newQueue.findIndex(s => s.id === song.id));
    }
    
    setCurrentSong(song);
    setIsPlaying(true);
    
    // Add to recently played
    setRecentlyPlayed(prev => {
      const filtered = prev.filter(s => s.id !== song.id);
      return [song, ...filtered].slice(0, 20);
    });

    // Simulate audio playback
    audioRef.current.src = song.searchLink;
  };

  const pauseSong = () => {
    setIsPlaying(false);
    audioRef.current.pause();
  };

  const resumeSong = () => {
    setIsPlaying(true);
    audioRef.current.play();
  };

  const nextSong = () => {
    if (queue.length === 0) return;
    
    let nextIndex;
    if (isShuffled) {
      nextIndex = Math.floor(Math.random() * queue.length);
    } else {
      nextIndex = (currentIndex + 1) % queue.length;
    }
    
    setCurrentIndex(nextIndex);
    playSong(queue[nextIndex]);
  };

  const previousSong = () => {
    if (queue.length === 0) return;
    
    const prevIndex = currentIndex === 0 ? queue.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    playSong(queue[prevIndex]);
  };

  const toggleShuffle = () => {
    setIsShuffled(!isShuffled);
  };

  const toggleRepeat = () => {
    const modes = ['none', 'one', 'all'];
    const currentModeIndex = modes.indexOf(repeatMode);
    const nextMode = modes[(currentModeIndex + 1) % modes.length];
    setRepeatMode(nextMode);
  };

  const toggleLike = (song) => {
    setLikedSongs(prev => {
      const newSet = new Set(prev);
      if (newSet.has(song.id)) {
        newSet.delete(song.id);
      } else {
        newSet.add(song.id);
      }
      return newSet;
    });
  };

  const createPlaylist = (name, songs = []) => {
    const playlist = {
      id: Date.now(),
      name,
      songs,
      createdAt: new Date(),
      cover: songs[0]?.albumArt || 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=300'
    };
    
    setPlaylists(prev => [...prev, playlist]);
    return playlist;
  };

  const addToQueue = (song) => {
    setQueue(prev => [...prev, song]);
  };

  const removeFromQueue = (index) => {
    setQueue(prev => prev.filter((_, i) => i !== index));
  };

  const getRecommendations = () => {
    // Simple AI-like recommendation based on recently played and liked songs
    const userGenres = new Set();
    recentlyPlayed.forEach(song => userGenres.add(song.genre));
    likedSongs.forEach(id => {
      const song = musicDatabase.find(s => s.id === id);
      if (song) userGenres.add(song.genre);
    });

    return musicDatabase
      .filter(song => userGenres.has(song.genre) || Math.random() > 0.7)
      .sort(() => Math.random() - 0.5)
      .slice(0, 10);
  };

  const value = {
    currentSong,
    isPlaying,
    queue,
    progress,
    volume,
    isShuffled,
    repeatMode,
    showLyrics,
    likedSongs,
    playlists,
    recentlyPlayed,
    playSong,
    pauseSong,
    resumeSong,
    nextSong,
    previousSong,
    toggleShuffle,
    toggleRepeat,
    toggleLike,
    setProgress,
    setVolume,
    setShowLyrics,
    createPlaylist,
    addToQueue,
    removeFromQueue,
    getRecommendations,
    musicDatabase
  };

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
};