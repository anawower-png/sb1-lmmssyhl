import React from 'react';
import { Home, Search, Music, PlusCircle, Settings, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const Navigation = ({ currentTab, onTabChange }) => {
  const { user, isGuest } = useAuth();

  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'library', icon: Music, label: 'Your Library' },
    { id: 'create', icon: PlusCircle, label: 'Create' }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 md:relative z-50">
      {/* Mobile Navigation */}
      <div className="flex items-center justify-around py-2 bg-black border-t border-secondary md:hidden glass">
        {tabs.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className={`flex flex-col items-center py-2 px-4 rounded-concave transition-all duration-300 ${
              currentTab === id
                ? 'text-primary bg-primary/20 shadow-glow animate-fadeIn'
                : 'text-textlight hover:text-white hover:bg-secondary/40'
            }`}
          >
            <Icon size={26} />
            <span className="text-xs mt-1">{label}</span>
          </button>
        ))}
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:flex md:flex-col md:w-64 md:h-screen md:bg-black md:border-r md:border-secondary glass">
        {/* Logo */}
        <div className="p-6 border-b border-secondary flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-glow animate-pulseRed">
            <span className="text-white font-bold text-2xl">F</span>
          </div>
          <h1 className="text-2xl font-display font-bold text-white animate-slideIn">FLOOWSOU</h1>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-2">
          {tabs.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={`w-full flex items-center space-x-3 py-3 px-4 rounded-concave transition-all duration-300 ${
                currentTab === id
                  ? 'text-white bg-primary/20 border-l-4 border-primary shadow-glow animate-fadeIn'
                  : 'text-textlight hover:text-white hover:bg-secondary/40 hover-glow'
              }`}
            >
              <Icon size={24} />
              <span className="font-medium">{label}</span>
            </button>
          ))}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-secondary">
          {user ? (
            <div className="flex items-center space-x-3">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-10 h-10 rounded-full object-cover shadow-glow"
              />
              <div className="flex-1">
                <p className="text-white font-medium text-sm">{user.name}</p>
                <p className="text-textlight text-xs capitalize">{user.subscription}</p>
              </div>
            </div>
          ) : isGuest ? (
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center shadow-innerGlass">
                <User size={20} className="text-textlight" />
              </div>
              <div className="flex-1">
                <p className="text-white font-medium text-sm">Guest User</p>
                <p className="text-textlight text-xs">Limited Access</p>
              </div>
            </div>
          ) : null}

          <button
            onClick={() => onTabChange('settings')}
            className={`w-full flex items-center space-x-3 py-2 px-3 rounded-concave transition-all duration-300 mt-3 ${
              currentTab === 'settings'
                ? 'text-white bg-primary/20 shadow-glow animate-fadeIn'
                : 'text-textlight hover:text-white hover:bg-secondary/40 hover-glow'
            }`}
          >
            <Settings size={20} />
            <span className="font-medium text-sm">Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navigation;
