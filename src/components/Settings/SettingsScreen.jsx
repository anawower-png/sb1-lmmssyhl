import React, { useState } from 'react';
import { 
  User, Bell, Shield, Download, Headphones, Globe,
  CreditCard, HelpCircle, LogOut, ChevronRight,
  Volume2, Wifi, Smartphone
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const SettingsScreen = () => {
  const [activeSection, setActiveSection] = useState('account');
  const { user, logout } = useAuth();

  const settingSections = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'playback', label: 'Playback', icon: Headphones },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy & Social', icon: Shield },
    { id: 'data', label: 'Data & Storage', icon: Download },
    { id: 'quality', label: 'Media Quality', icon: Volume2 },
    { id: 'language', label: 'Language', icon: Globe },
    { id: 'subscription', label: 'Subscription', icon: CreditCard },
    { id: 'support', label: 'Help & Support', icon: HelpCircle }
  ];

  const SettingItem = ({ icon: Icon, title, description, action, value }) => (
    <div className="flex items-center justify-between p-4 hover:bg-gray-800/50 rounded-lg transition-colors">
      <div className="flex items-center space-x-3">
        <Icon size={20} className="text-gray-400" />
        <div>
          <h3 className="text-white font-medium">{title}</h3>
          {description && <p className="text-gray-400 text-sm">{description}</p>}
        </div>
      </div>
      <div className="flex items-center space-x-2">
        {value && <span className="text-gray-400 text-sm">{value}</span>}
        {action}
      </div>
    </div>
  );

  const Toggle = ({ enabled, onChange }) => (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative w-12 h-6 rounded-full transition-colors ${enabled ? 'bg-red-600' : 'bg-gray-600'}`}
    >
      <div
        className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${enabled ? 'transform translate-x-7' : 'transform translate-x-1'}`}
      ></div>
    </button>
  );

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'account':
        return (
          <div className="space-y-2">
            <SettingItem
              icon={User}
              title="Profile"
              description="Edit your profile information"
              action={<ChevronRight size={16} className="text-gray-400" />}
            />
            <SettingItem
              icon={User}
              title="Username"
              value={user?.name}
              action={<ChevronRight size={16} className="text-gray-400" />}
            />
            <SettingItem
              icon={User}
              title="Email"
              value={user?.email}
              action={<ChevronRight size={16} className="text-gray-400" />}
            />
          </div>
        );

      case 'playback':
        return (
          <div className="space-y-2">
            <SettingItem
              icon={Volume2}
              title="Crossfade"
              description="Smoothly transition between songs"
              action={<Toggle enabled={true} onChange={() => {}} />}
            />
            <SettingItem
              icon={Volume2}
              title="Gapless Playback"
              description="Remove silence between tracks"
              action={<Toggle enabled={true} onChange={() => {}} />}
            />
            <SettingItem
              icon={Volume2}
              title="Autoplay"
              description="Keep the music playing"
              action={<Toggle enabled={false} onChange={() => {}} />}
            />
            <SettingItem
              icon={Volume2}
              title="Equalizer"
              description="Customize your sound"
              action={<ChevronRight size={16} className="text-gray-400" />}
            />
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-2">
            <SettingItem
              icon={Bell}
              title="Push Notifications"
              description="Get notified about new releases"
              action={<Toggle enabled={true} onChange={() => {}} />}
            />
            <SettingItem
              icon={Bell}
              title="Email Notifications"
              description="Receive updates via email"
              action={<Toggle enabled={false} onChange={() => {}} />}
            />
            <SettingItem
              icon={Bell}
              title="Friend Activity"
              description="See what friends are playing"
              action={<Toggle enabled={true} onChange={() => {}} />}
            />
          </div>
        );

      case 'privacy':
        return (
          <div className="space-y-2">
            <SettingItem
              icon={Shield}
              title="Private Session"
              description="Hide your activity from friends"
              action={<Toggle enabled={false} onChange={() => {}} />}
            />
            <SettingItem
              icon={Shield}
              title="Listening Activity"
              description="Share what you're playing"
              action={<Toggle enabled={true} onChange={() => {}} />}
            />
            <SettingItem
              icon={Shield}
              title="Playlist Visibility"
              description="Control who can see your playlists"
              action={<ChevronRight size={16} className="text-gray-400" />}
            />
            <SettingItem
              icon={Smartphone}
              title="Jam Session"
              description="Allow friends to join via Bluetooth"
              action={<Toggle enabled={false} onChange={() => {}} />}
            />
          </div>
        );

      case 'data':
        return (
          <div className="space-y-2">
            <SettingItem
              icon={Wifi}
              title="Streaming Quality"
              value="High (320 kbps)"
              action={<ChevronRight size={16} className="text-gray-400" />}
            />
            <SettingItem
              icon={Download}
              title="Download Quality"
              value="Very High"
              action={<ChevronRight size={16} className="text-gray-400" />}
            />
            <SettingItem
              icon={Wifi}
              title="WiFi Only Downloads"
              description="Download only on WiFi"
              action={<Toggle enabled={true} onChange={() => {}} />}
            />
            <SettingItem
              icon={Download}
              title="Clear Cache"
              description="Free up storage space"
              action={
                <button className="px-4 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors">
                  Clear
                </button>
              }
            />
          </div>
        );

      case 'quality':
        return (
          <div className="space-y-2">
            <SettingItem
              icon={Volume2}
              title="Music Quality"
              value="Very High"
              action={<ChevronRight size={16} className="text-gray-400" />}
            />
            <SettingItem
              icon={Volume2}
              title="Podcast Quality"
              value="High"
              action={<ChevronRight size={16} className="text-gray-400" />}
            />
            <SettingItem
              icon={Volume2}
              title="Video Quality"
              value="Auto"
              action={<ChevronRight size={16} className="text-gray-400" />}
            />
          </div>
        );

      case 'language':
        return (
          <div className="space-y-2">
            <SettingItem
              icon={Globe}
              title="App Language"
              value="English"
              action={<ChevronRight size={16} className="text-gray-400" />}
            />
            <SettingItem
              icon={Globe}
              title="Content Language"
              value="All Languages"
              action={<ChevronRight size={16} className="text-gray-400" />}
            />
            <SettingItem
              icon={Globe}
              title="Right-to-Left Support"
              description="Enable RTL layout"
              action={<Toggle enabled={false} onChange={() => {}} />}
            />
          </div>
        );

      case 'subscription':
        return (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-red-600/20 to-purple-600/20 border border-red-500/30 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {user?.subscription === 'premium' ? 'Premium' : 'Free'} Plan
                  </h3>
                  <p className="text-gray-300">
                    {user?.subscription === 'premium' ? 'Unlimited access to all features' : 'Limited features with ads'}
                  </p>
                </div>
                {user?.subscription !== 'premium' && (
                  <button className="px-6 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors">
                    Upgrade
                  </button>
                )}
              </div>
              <div className="space-y-2 text-sm text-gray-300">
                {['Ad-free listening', 'Offline downloads', 'Unlimited skips', 'High-quality audio'].map((feature) => (
                  <div className="flex justify-between" key={feature}>
                    <span>{feature}</span>
                    <span>{user?.subscription === 'premium' ? '✓' : '✗'}</span>
                  </div>
                ))}
              </div>
            </div>
            <SettingItem
              icon={CreditCard}
              title="Payment Method"
              value="•••• 1234"
              action={<ChevronRight size={16} className="text-gray-400" />}
            />
            <SettingItem
              icon={CreditCard}
              title="Billing History"
              description="View your payment history"
              action={<ChevronRight size={16} className="text-gray-400" />}
            />
          </div>
        );

      case 'support':
        return (
          <div className="space-y-2">
            <SettingItem
              icon={HelpCircle}
              title="Help Center"
              description="Find answers to common questions"
              action={<ChevronRight size={16} className="text-gray-400" />}
            />
            <SettingItem
              icon={HelpCircle}
              title="Contact Support"
              description="Get help from our team"
              action={<ChevronRight size={16} className="text-gray-400" />}
            />
            <SettingItem
              icon={HelpCircle}
              title="Report a Problem"
              description="Let us know about issues"
              action={<ChevronRight size={16} className="text-gray-400" />}
            />
            <SettingItem
              icon={HelpCircle}
              title="About FLOOWSOU"
              value="v2.1.0"
              action={<ChevronRight size={16} className="text-gray-400" />}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">Settings</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Settings Menu */}
          <div className="bg-gray-800/50 rounded-xl p-4 h-fit">
            <nav className="space-y-2">
              {settingSections.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveSection(id)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
                    activeSection === id
                      ? 'bg-red-600 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{label}</span>
                </button>
              ))}

              <div className="pt-4 border-t border-gray-700">
                <button
                  onClick={logout}
                  className="w-full flex items-center space-x-3 p-3 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all duration-200"
                >
                  <LogOut size={20} />
                  <span className="font-medium">Sign Out</span>
                </button>
              </div>
            </nav>
          </div>

          {/* Settings Content */}
          <div className="lg:col-span-2 bg-gray-800/50 rounded-xl p-6">
            <h2 className="text-xl font-semibold text-white mb-6">
              {settingSections.find(s => s.id === activeSection)?.label}
            </h2>
            {renderSectionContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsScreen;
