import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { MusicProvider } from './contexts/MusicContext';
import AuthScreen from './components/Auth/AuthScreen';
import Navigation from './components/Layout/Navigation';
import Header from './components/Layout/Header';
import MiniPlayer from './components/Player/MiniPlayer';
import FullPlayer from './components/Player/FullPlayer';
import HomeScreen from './components/Home/HomeScreen';
import SearchScreen from './components/Search/SearchScreen';
import LibraryScreen from './components/Library/LibraryScreen';
import CreateScreen from './components/Create/CreateScreen';
import SettingsScreen from './components/Settings/SettingsScreen';

const AppContent = () => {
  const [currentTab, setCurrentTab] = useState('home');
  const [showFullPlayer, setShowFullPlayer] = useState(false);
  const { loading, isAuthenticated } = useAuth();

  // Show splash screen with animated logo
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading || showSplash) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-900/20 flex items-center justify-center">
        <div className="text-center">
          <div className="relative mb-8">
            <div className="w-32 h-32 bg-gradient-to-br from-red-500 to-red-700 rounded-3xl flex items-center justify-center mx-auto shadow-2xl transform hover:scale-105 transition-transform duration-500">
              <div className="text-6xl font-bold text-white animate-pulse">F</div>
            </div>
            {/* AI-like wave effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-red-500/20 via-purple-500/20 to-red-500/20 rounded-full blur-xl animate-pulse"></div>
          </div>
          
          <h1 className="text-5xl font-bold text-white mb-4 animate-fade-in">FLOOWSOU</h1>
          <p className="text-xl text-gray-300 animate-fade-in delay-300">Discover. Create. Stream.</p>
          
          <div className="mt-8 flex justify-center">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce delay-75"></div>
              <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce delay-150"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AuthScreen />;
  }

  const renderCurrentTab = () => {
    switch (currentTab) {
      case 'home':
        return <HomeScreen />;
      case 'search':
        return <SearchScreen />;
      case 'library':
        return <LibraryScreen />;
      case 'create':
        return <CreateScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-black flex">
      {/* Desktop Sidebar + Mobile Navigation */}
      <Navigation 
        currentTab={currentTab} 
        onTabChange={setCurrentTab}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title={currentTab.charAt(0).toUpperCase() + currentTab.slice(1)}
          showBackButton={false}
        />
        
        <main className="flex-1 overflow-hidden bg-gradient-to-b from-gray-900/50 to-black">
          {renderCurrentTab()}
        </main>

        {/* Mini Player */}
        <MiniPlayer onExpand={() => setShowFullPlayer(true)} />
      </div>

      {/* Full Player Modal */}
      {showFullPlayer && (
        <FullPlayer onCollapse={() => setShowFullPlayer(false)} />
      )}
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <MusicProvider>
        <AppContent />
      </MusicProvider>
    </AuthProvider>
  );
}

export default App;