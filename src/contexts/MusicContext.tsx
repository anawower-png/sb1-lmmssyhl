import React, { createContext, useState, useContext, useRef, ReactNode } from 'react';
import { musicDatabase } from '../data/musicDatabase';

interface Song {
  id: number;
  title: string;
  artist: string;
  genre: string;
  duration: string;
  searchLink: string;
  albumArt: string;
}

interface Playlist {
  id: number | string;
  name: string;
  songs: Song[];
  createdAt: Date;
  cover: string;
}

interface MusicContextType {
  currentSong: Song | null;
  isPlaying: boolean;
  queue: Song[];
  currentIndex: number;
  progress: number;
  volume: number;
  isShuffled: boolean;
  repeatMode: string;
  showLyrics: boolean;
  likedSongs: Set<number>;
  playlists: Playlist[];
  recentlyPlayed: Song[];
  musicDatabase: Song[];
  playSong: (song: Song, newQueue?: Song[]) => void;
  pauseSong: () => void;
  resumeSong: () => void;
  nextSong: () => void;
  previousSong: () => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  toggleLike: (song: Song) => void;
  setProgress: (progress: number) => void;
  setVolume: (volume: number) => void;
  setShowLyrics: (show: boolean) => void;
  createPlaylist: (name: string, songs?: Song[]) => Playlist;
  addToQueue: (song: Song) => void;
  removeFromQueue: (index: number) => void;
  getRecommendations: () => Song[];
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export const useMusic = () => {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return context;
};

interface MusicProviderProps {
  children: ReactNode;
}

export const MusicProvider: React.FC<MusicProviderProps> = ({ children }) => {
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [queue, setQueue] = useState<Song[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState('none'); // none, one, all
  const [showLyrics, setShowLyrics] = useState(false);
  const [likedSongs, setLikedSongs] = useState(new Set<number>());
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [recentlyPlayed, setRecentlyPlayed] = useState<Song[]>([]);
  const audioRef = useRef(new Audio());

  const playSong = (song: Song, newQueue: Song[] = []) => {
    if (newQueue.length > 0) {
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

  const toggleLike = (song: Song) => {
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

  const createPlaylist = (name: string, songs: Song[] = []): Playlist => {
    const playlist: Playlist = {
      id: Date.now(),
      name,
      songs,
      createdAt: new Date(),
      cover: songs[0]?.albumArt || 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=300'
    };
    
    setPlaylists(prev => [...prev, playlist]);
    return playlist;
  };

  const addToQueue = (song: Song) => {
    setQueue(prev => [...prev, song]);
  };

  const removeFromQueue = (index: number) => {
    setQueue(prev => prev.filter((_, i) => i !== index));
  };

  const getRecommendations = (): Song[] => {
    // Simple AI-like recommendation based on recently played and liked songs
    const userGenres = new Set<string>();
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

  const value: MusicContextType = {
    currentSong,
    isPlaying,
    queue,
    currentIndex,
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