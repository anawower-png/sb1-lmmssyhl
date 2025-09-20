import React from 'react';
import { Play, Heart, MoreHorizontal } from 'lucide-react';
import { useMusic } from '../../contexts/MusicContext';
import { useAuth } from '../../contexts/AuthContext';

const HomeScreen = () => {
  const {
    playSong,
    toggleLike,
    likedSongs,
    recentlyPlayed,
    getRecommendations,
    musicDatabase,
  } = useMusic();
  const { user, isGuest } = useAuth();

  const recommendations = getRecommendations();
  const trendingSongs = musicDatabase.slice(0, 12);

  const SongCard = ({ song }) => (
    <div className="group relative bg-black/20 hover:bg-red-800/30 rounded-2xl p-3 cursor-pointer transition-all duration-300">
      <img
        src={song.albumArt}
        alt={song.title}
        className="w-full aspect-square rounded-2xl object-cover"
      />
      <div className="absolute bottom-3 right-3 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={(e) => {
            e.stopPropagation();
            playSong(song, musicDatabase);
          }}
          className="w-12 h-12 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center shadow-lg transition-colors"
        >
          <Play size={20} className="text-white ml-1" />
        </button>
      </div>
      <h3 className="mt-2 text-white font-semibold truncate">{song.title}</h3>
      <p className="text-red-300 text-sm truncate">{song.artist}</p>
    </div>
  );

  const PlaylistRow = ({ song }) => (
    <div
      className="flex items-center justify-between p-2 rounded-2xl hover:bg-red-800/20 transition-colors cursor-pointer group"
      onClick={() => playSong(song, musicDatabase)}
    >
      <div className="flex items-center space-x-3">
        <img
          src={song.albumArt}
          alt={song.title}
          className="w-14 h-14 rounded-2xl object-cover"
        />
        <div className="min-w-0">
          <h4 className="text-white font-medium truncate">{song.title}</h4>
          <p className="text-red-300 text-sm truncate">
            {song.artist} • {song.duration}
          </p>
        </div>
      </div>
      <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleLike(song);
          }}
          className="p-2 rounded-full hover:bg-red-700/30 transition-colors"
        >
          <Heart
            size={16}
            className={`${likedSongs.has(song.id) ? 'text-red-600 fill-red-600' : 'text-red-300'}`}
          />
        </button>
        <button className="p-2 rounded-full hover:bg-red-700/30 transition-colors">
          <MoreHorizontal size={16} className="text-red-300" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex-1 overflow-auto bg-black">
      {/* Hero Section */}
      <div className="relative h-72 bg-gradient-to-br from-black via-red-900/30 to-black rounded-3xl m-6 overflow-hidden p-8 flex items-center">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Good{' '}
            {new Date().getHours() < 12
              ? 'morning'
              : new Date().getHours() < 18
              ? 'afternoon'
              : 'evening'}
            {user && `, ${user.name.split(' ')[0]}`}
          </h1>
          <p className="text-red-300 text-lg">
            Discover tracks curated just for you
          </p>
          {isGuest && (
            <div className="mt-4">
              <p className="text-sm text-yellow-400 bg-yellow-500/10 px-4 py-2 rounded-2xl inline-block">
                Sign up for unlimited access & personalized recommendations
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="px-6 space-y-10">
        {/* Recently Played */}
        {recentlyPlayed.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Jump Back In</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 overflow-x-auto">
              {recentlyPlayed.slice(0, 8).map((song) => (
                <SongCard key={song.id} song={song} />
              ))}
            </div>
          </section>
        )}

        {/* Recommendations */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-white">Made for You</h2>
            <button className="text-red-300 hover:text-white transition-colors text-sm">
              Show all
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {recommendations.map((song) => (
              <SongCard key={`rec-${song.id}`} song={song} />
            ))}
          </div>
        </section>

        {/* Trending */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-white">Trending Now</h2>
            <button className="text-red-300 hover:text-white transition-colors text-sm">
              Show all
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {trendingSongs.map((song) => (
              <SongCard key={`trending-${song.id}`} song={song} />
            ))}
          </div>
        </section>

        {/* Recently Played List */}
        {recentlyPlayed.length > 8 && (
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Recently Played</h2>
            <div className="space-y-2">
              {recentlyPlayed.slice(8, 18).map((song, i) => (
                <PlaylistRow key={`recent-${song.id}-${i}`} song={song} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default HomeScreen;
