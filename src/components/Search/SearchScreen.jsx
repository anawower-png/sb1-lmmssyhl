import React, { useState } from 'react';
import { Search, Mic, X } from 'lucide-react';
import { useMusic } from '../../contexts/MusicContext';
import { categories, genres } from '../../data/musicDatabase';

const SearchScreen = () => {
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [recentSearches] = useState(['Pop music', 'Jazz classics', 'Electronic beats']);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const { musicDatabase, playSong } = useMusic();

  const handleSearch = (searchQuery) => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const results = musicDatabase.filter(song => 
      song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.genre.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    setSearchResults(results);
  };

  const handleVoiceSearch = () => {
    setIsVoiceActive(true);
    // Simulate voice search
    setTimeout(() => {
      setIsVoiceActive(false);
      setQuery('Jazz music for relaxation');
      handleSearch('Jazz music for relaxation');
    }, 2000);
  };

  const CategoryCard = ({ category }) => (
    <div 
      className="relative h-24 rounded-lg overflow-hidden cursor-pointer group"
      style={{
        background: `linear-gradient(135deg, ${category.color.replace('from-', '').replace('to-', ', ')})`,
      }}
    >
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
      <div className="relative h-full flex items-end p-3">
        <h3 className="text-white font-semibold text-lg">{category.name}</h3>
      </div>
      <img
        src={category.image}
        alt={category.name}
        className="absolute top-2 right-2 w-12 h-12 rounded-lg object-cover shadow-lg transform rotate-12 group-hover:rotate-6 transition-transform"
      />
    </div>
  );

  const SearchResult = ({ song }) => (
    <div 
      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800/50 cursor-pointer group transition-colors"
      onClick={() => playSong(song, musicDatabase)}
    >
      <img
        src={song.albumArt}
        alt={song.title}
        className="w-12 h-12 rounded-lg object-cover"
      />
      <div className="flex-1 min-w-0">
        <h4 className="text-white font-medium truncate">{song.title}</h4>
        <p className="text-gray-400 text-sm truncate">{song.artist} • {song.genre}</p>
      </div>
      <span className="text-gray-500 text-sm">{song.duration}</span>
    </div>
  );

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-6">What do you want to listen to?</h1>
          
          {/* Search Bar */}
          <div className="relative">
            <div className="relative flex items-center">
              <Search size={20} className="absolute left-4 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  handleSearch(e.target.value);
                }}
                placeholder="Artists, songs, genres, or moods..."
                className="w-full pl-12 pr-20 py-4 bg-gray-800/50 border border-gray-700 rounded-full text-white placeholder-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all duration-200"
              />
              
              <div className="absolute right-4 flex items-center space-x-2">
                {query && (
                  <button
                    onClick={() => {
                      setQuery('');
                      setSearchResults([]);
                    }}
                    className="p-1 rounded-full hover:bg-gray-700 transition-colors"
                  >
                    <X size={16} className="text-gray-400" />
                  </button>
                )}
                
                <button
                  onClick={handleVoiceSearch}
                  className={`p-2 rounded-full transition-colors ${
                    isVoiceActive 
                      ? 'bg-red-600 text-white animate-pulse' 
                      : 'hover:bg-gray-700 text-gray-400'
                  }`}
                >
                  <Mic size={16} />
                </button>
              </div>
            </div>

            {isVoiceActive && (
              <div className="absolute top-full left-0 right-0 mt-2 p-4 bg-gray-800 rounded-lg border border-gray-700">
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce delay-75"></div>
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce delay-150"></div>
                  <span className="text-white ml-3">Listening...</span>
                </div>
              </div>
            )}
          </div>

          {/* Recent Searches */}
          {!query && recentSearches.length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-white mb-3">Recent searches</h3>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setQuery(search);
                      handleSearch(search);
                    }}
                    className="px-4 py-2 bg-gray-800/50 rounded-full text-gray-300 text-sm hover:bg-gray-700/50 transition-colors"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Search Results */}
        {searchResults.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Search Results</h2>
            <div className="space-y-2">
              {searchResults.map((song) => (
                <SearchResult key={song.id} song={song} />
              ))}
            </div>
          </div>
        )}

        {/* Browse All Categories */}
        {!query && (
          <>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-4">Browse all</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {categories.map((category) => (
                  <CategoryCard key={category.name} category={category} />
                ))}
              </div>
            </div>

            {/* Trending Searches */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Trending searches</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['Chill vibes', 'Workout music', 'Study focus', 'Party hits'].map((trend, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setQuery(trend);
                      handleSearch(trend);
                    }}
                    className="flex items-center space-x-3 p-4 bg-gray-800/30 hover:bg-gray-800/50 rounded-lg transition-colors text-left"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500/20 to-purple-500/20 rounded-lg flex items-center justify-center">
                      <Search size={20} className="text-gray-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-medium">{trend}</h3>
                      <p className="text-gray-400 text-sm">Trending now</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SearchScreen;