import React, { useState } from 'react';
import { Plus, Download, Clock, Heart, Music, Grid3X3, List, Search } from 'lucide-react';
import { useMusic } from '../../contexts/MusicContext';
import { useAuth } from '../../contexts/AuthContext';

const LibraryScreen = () => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [viewMode, setViewMode] = useState('list');
  const [searchQuery, setSearchQuery] = useState('');

  const { playlists, likedSongs, recentlyPlayed, musicDatabase, playSong, createPlaylist } = useMusic();
  const { user, isGuest } = useAuth();

  const filters = [
    { id: 'all', label: 'All', icon: Music },
    { id: 'playlists', label: 'Playlists', icon: Music },
    { id: 'artists', label: 'Artists', icon: Music },
    { id: 'albums', label: 'Albums', icon: Music },
    { id: 'downloaded', label: 'Downloaded', icon: Download }
  ];

  const likedSongsPlaylist = {
    id: 'liked',
    name: 'Liked Songs',
    songs: musicDatabase.filter(song => likedSongs.has(song.id)),
    cover: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=300',
    isLikedSongs: true
  };

  const recentPlaylist = {
    id: 'recent',
    name: 'Recently Played',
    songs: recentlyPlayed,
    cover: recentlyPlayed[0]?.albumArt || 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=300',
    isRecent: true
  };

  const allPlaylists = [likedSongsPlaylist, recentPlaylist, ...playlists];

  const filteredItems = allPlaylists.filter(playlist => {
    if (filter === 'downloaded' && !user) return false;
    if (searchQuery) return playlist.name.toLowerCase().includes(searchQuery.toLowerCase());
    return true;
  });

  const PlaylistCard = ({ playlist }) => (
    <div
      className="group cursor-pointer glass rounded-2xl overflow-hidden shadow-glow hover:shadow-glowLg transition-shadow duration-300"
      onClick={() => playlist.songs.length > 0 && playSong(playlist.songs[0], playlist.songs)}
    >
      {viewMode === 'grid' ? (
        <div className="relative">
          <img src={playlist.cover} alt={playlist.name} className="w-full aspect-square object-cover rounded-2xl" />
          {playlist.songs.length > 0 && (
            <button className="absolute bottom-3 right-3 w-12 h-12 bg-primary rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-glow">
              <Music size={20} className="text-white" />
            </button>
          )}
          <div className="p-3">
            <h3 className="text-white font-medium truncate">{playlist.name}</h3>
            <p className="text-gray-400 text-sm">{playlist.songs.length} songs</p>
          </div>
        </div>
      ) : (
        <div className="flex items-center space-x-4 p-3 hover:bg-gray-800/40 rounded-2xl transition-all duration-300">
          <img src={playlist.cover} alt={playlist.name} className="w-16 h-16 rounded-lg object-cover" />
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-medium truncate">{playlist.name}</h3>
            <p className="text-gray-400 text-sm">
              {playlist.isLikedSongs && <Heart size={14} className="inline mr-1 text-red-500" />}
              {playlist.isRecent && <Clock size={14} className="inline mr-1 text-blue-500" />}
              {playlist.songs.length} songs
            </p>
          </div>
          {!isGuest && (
            <Download size={16} className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          )}
        </div>
      )}
    </div>
  );

  const handleCreatePlaylist = () => {
    const name = prompt('Enter playlist name:');
    if (name) createPlaylist(name);
  };

  if (isGuest) {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="text-center glass p-6 rounded-2xl shadow-glow">
          <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-innerGlass">
            <Music size={48} className="text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">Your Library</h2>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Sign up to create playlists, save your favorite songs, and access your music across all devices.
          </p>
          <button className="px-8 py-3 bg-primary text-white rounded-full font-medium hover:bg-accent transition-colors shadow-glow">
            Sign Up Free
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-glow animate-pulseRed">
            <Music size={24} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white animate-slideIn">Your Library</h1>
        </div>

        <div className="flex items-center space-x-3">
          <button onClick={handleCreatePlaylist} className="p-2 rounded-full hover:bg-gray-800/40 transition-colors shadow-innerGlass">
            <Plus size={24} className="text-gray-400 hover:text-white transition-colors" />
          </button>

          <button onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')} className="p-2 rounded-full hover:bg-gray-800/40 transition-colors shadow-innerGlass">
            {viewMode === 'list' ? (
              <Grid3X3 size={24} className="text-gray-400 hover:text-white transition-colors" />
            ) : (
              <List size={24} className="text-gray-400 hover:text-white transition-colors" />
            )}
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder="Search in your library"
          className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-700 rounded-2xl text-white placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all duration-200"
        />
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-2 mb-6 overflow-x-auto">
        {filters.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setFilter(id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-200 whitespace-nowrap ${
              filter === id
                ? 'bg-primary text-white shadow-glow'
                : 'bg-gray-800/50 text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            <Icon size={16} />
            <span className="text-sm font-medium">{label}</span>
          </button>
        ))}
      </div>

      {/* Sort Options */}
      <div className="flex items-center space-x-4 mb-6">
        <span className="text-gray-400 text-sm">Sort by:</span>
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          className="bg-gray-800/50 border border-gray-700 text-white rounded-2xl px-3 py-1 text-sm focus:border-primary focus:ring-2 focus:ring-primary/30"
        >
          <option value="recent">Recently played</option>
          <option value="added">Recently added</option>
          <option value="alphabetical">Alphabetical</option>
          <option value="artist">Artist</option>
        </select>
      </div>

      {/* Content */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-12">
          <Music size={48} className="text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-white mb-2">No items found</h3>
          <p className="text-gray-400">{searchQuery ? 'Try different search terms' : 'Create your first playlist to get started'}</p>
        </div>
      ) : (
        <div className={`${viewMode === 'grid' ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4' : 'space-y-2'}`}>
          {filteredItems.map(playlist => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      )}
    </div>
  );
};

export default LibraryScreen;
