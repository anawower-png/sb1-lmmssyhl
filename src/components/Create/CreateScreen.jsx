import React, { useState } from 'react';
import { 
  Plus, Users, Shuffle, Mic, Square, Play, Pause, 
  Volume2, Settings, Save, Download, Share 
} from 'lucide-react';
import { useMusic } from '../../contexts/MusicContext';
import { useAuth } from '../../contexts/AuthContext';

const CreateScreen = () => {
  const [activeTab, setActiveTab] = useState('playlist');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [tracks, setTracks] = useState([]);
  const { createPlaylist } = useMusic();
  const { user, isGuest } = useAuth();

  const CreateOption = ({ icon: Icon, title, description, onClick, disabled = false }) => (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full p-6 text-left rounded-xl border-2 border-gray-700 hover:border-red-500 transition-all duration-200 group ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-800/30'
      }`}
    >
      <div className="flex items-start space-x-4">
        <div className="p-3 bg-red-600/20 rounded-lg group-hover:bg-red-600/30 transition-colors">
          <Icon size={24} className="text-red-500" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
          <p className="text-gray-400">{description}</p>
        </div>
      </div>
    </button>
  );

  const MusicStudio = () => {
    const [selectedTrack, setSelectedTrack] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(0.7);

    const trackTypes = [
      { name: 'Drums', color: 'bg-red-500' },
      { name: 'Bass', color: 'bg-blue-500' },
      { name: 'Synth', color: 'bg-green-500' },
      { name: 'Piano', color: 'bg-purple-500' },
      { name: 'Vocal', color: 'bg-yellow-500' }
    ];

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Music Studio</h2>
          <div className="flex items-center space-x-3">
            <button className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors">
              <Save size={20} className="inline mr-2" />
              Save Project
            </button>
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
              <Download size={20} className="inline mr-2" />
              Export
            </button>
          </div>
        </div>

        {/* Transport Controls */}
        <div className="bg-gray-800/50 rounded-xl p-4">
          <div className="flex items-center justify-center space-x-4">
            <button
              onClick={() => setIsRecording(!isRecording)}
              className={`p-3 rounded-full transition-colors ${
                isRecording ? 'bg-red-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-red-600 hover:text-white'
              }`}
            >
              {isRecording ? <Square size={24} /> : <Mic size={24} />}
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-4 bg-red-600 rounded-full text-white hover:bg-red-700 transition-colors"
            >
              {isPlaying ? <Pause size={28} /> : <Play size={28} />}
            </button>

            <div className="flex items-center space-x-3 ml-8">
              <Volume2 size={20} className="text-gray-400" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-24 slider"
              />
            </div>

            <div className="ml-8 text-white font-mono text-lg">
              {Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, '0')}
            </div>
          </div>
        </div>

        {/* Track Mixer */}
        <div className="bg-gray-800/50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Tracks</h3>
          <div className="space-y-3">
            {trackTypes.map((track, index) => (
              <div key={index} className="flex items-center space-x-4 p-3 bg-gray-700/50 rounded-lg">
                <div className={`w-4 h-4 rounded ${track.color}`}></div>
                <span className="text-white font-medium w-16">{track.name}</span>
                
                <div className="flex-1 bg-gray-600 h-2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${track.color} transition-all duration-300`}
                    style={{ width: `${Math.random() * 100}%` }}
                  ></div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    defaultValue="0.7"
                    className="w-20 slider"
                  />
                  <button className="p-1 text-gray-400 hover:text-white">
                    <Settings size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Effects Panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {['Reverb', 'Delay', 'EQ', 'Compressor'].map((effect) => (
            <div key={effect} className="bg-gray-800/50 rounded-lg p-4">
              <h4 className="text-white font-medium mb-3">{effect}</h4>
              <div className="space-y-2">
                <input type="range" className="w-full slider" defaultValue="0.5" />
                <input type="range" className="w-full slider" defaultValue="0.3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  if (isGuest) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <Plus size={48} className="text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">Create & Share</h2>
          <p className="text-gray-400 mb-6">
            Sign up to create playlists, collaborate with friends, and access the music production studio.
          </p>
          <button className="px-8 py-3 bg-red-600 text-white rounded-full font-medium hover:bg-red-700 transition-colors">
            Sign Up to Create
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Create</h1>
          <p className="text-gray-400">Express your creativity with playlists and music production</p>
        </div>

        {/* Tabs */}
        <div className="flex mb-8 bg-gray-800/50 rounded-lg p-1">
          <button
            onClick={() => setActiveTab('playlist')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
              activeTab === 'playlist' 
                ? 'bg-red-600 text-white shadow-lg' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Playlists
          </button>
          <button
            onClick={() => setActiveTab('studio')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
              activeTab === 'studio' 
                ? 'bg-red-600 text-white shadow-lg' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Music Studio
          </button>
        </div>

        {/* Content */}
        {activeTab === 'playlist' ? (
          <div className="space-y-6">
            <CreateOption
              icon={Plus}
              title="Create Playlist"
              description="Curate your own collection of songs and share them with the world"
              onClick={() => {
                const name = prompt('Enter playlist name:');
                if (name) createPlaylist(name);
              }}
            />

            <CreateOption
              icon={Users}
              title="Collaborative Playlist"
              description="Create a playlist that friends can add songs to together"
              onClick={() => {
                const name = prompt('Enter collaborative playlist name:');
                if (name) createPlaylist(`${name} (Collaborative)`);
              }}
            />

            <CreateOption
              icon={Shuffle}
              title="AI Blend"
              description="Mix your music taste with friends to create unique playlists"
              onClick={() => {
                alert('AI Blend feature coming soon! This will analyze your listening habits and create personalized mixes.');
              }}
            />

            <CreateOption
              icon={Share}
              title="Share & Discover"
              description="Share your playlists and discover what others are listening to"
              onClick={() => {
                alert('Social features coming soon! Connect with friends and share your musical discoveries.');
              }}
            />
          </div>
        ) : (
          <MusicStudio />
        )}

        {/* Pro Features Notice */}
        {user?.subscription === 'free' && (
          <div className="mt-8 bg-gradient-to-r from-red-600/20 to-purple-600/20 border border-red-500/30 rounded-xl p-6">
            <div className="flex items-start space-x-4">
              <div className="p-2 bg-red-600/20 rounded-lg">
                <Settings size={24} className="text-red-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Unlock Pro Features</h3>
                <p className="text-gray-300 mb-4">
                  Get access to advanced music production tools, unlimited collaborative playlists, 
                  and AI-powered features with FLOOWSOU Premium.
                </p>
                <button className="px-6 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors">
                  Upgrade to Premium
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateScreen;