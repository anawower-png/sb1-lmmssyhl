import React from 'react';
import { ChevronLeft, ChevronRight, Bell, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const Header = ({ title, showBackButton = false, onBack }) => {
  const { user, isGuest, logout } = useAuth();

  return (
    <header className="bg-black/90 backdrop-blur-md border-b border-gray-800 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center space-x-4">
        {showBackButton && (
          <button
            onClick={onBack}
            className="p-2 rounded-full hover:bg-gray-800/50 transition-colors"
          >
            <ChevronLeft size={24} className="text-white" />
          </button>
        )}
        
        <div className="flex items-center space-x-2">
          <button className="p-2 rounded-full hover:bg-gray-800/50 transition-colors">
            <ChevronLeft size={20} className="text-gray-400" />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-800/50 transition-colors">
            <ChevronRight size={20} className="text-gray-400" />
          </button>
        </div>

        {title && (
          <h1 className="text-xl font-bold text-white">{title}</h1>
        )}
      </div>

      <div className="flex items-center space-x-4">
        {!isGuest && (
          <button className="p-2 rounded-full hover:bg-gray-800/50 transition-colors relative">
            <Bell size={20} className="text-gray-400" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
          </button>
        )}

        {user ? (
          <div className="relative group">
            <button className="flex items-center space-x-2 p-2 rounded-full hover:bg-gray-800/50 transition-colors">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="text-white font-medium hidden md:block">{user.name}</span>
            </button>
            
            <div className="absolute right-0 top-12 w-48 bg-gray-900 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="p-2">
                <button
                  onClick={logout}
                  className="w-full text-left p-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        ) : isGuest ? (
          <div className="flex items-center space-x-2 p-2 rounded-full bg-gray-800/50">
            <User size={20} className="text-gray-400" />
            <span className="text-gray-400 text-sm hidden md:block">Guest</span>
          </div>
        ) : null}
      </div>
    </header>
  );
};

export default Header;