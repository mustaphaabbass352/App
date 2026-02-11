
import React, { useState } from 'react';
import { AppState } from '../types';
import { Settings, Save, LogOut, Database, User, Bell, ChevronRight, ShieldCheck, Trash2, Moon, Sun } from 'lucide-react';

interface SettingsProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const SettingsView: React.FC<SettingsProps> = ({ state, setState }) => {
  const [tempName, setTempName] = useState(state.businessName);
  const [showSaved, setShowSaved] = useState(false);

  const handleSaveName = () => {
    setState(prev => ({ ...prev, businessName: tempName }));
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 2000);
  };

  const clearAllData = () => {
    if (window.confirm('Are you sure you want to delete ALL your data? This cannot be undone.')) {
      const resetState: AppState = {
        transactions: [],
        debts: [],
        inventory: [],
        theme: state.theme,
        businessName: 'My Ghana Shop'
      };
      setState(resetState);
      setTempName('My Ghana Shop');
      alert('Data cleared successfully.');
    }
  };

  const toggleTheme = () => {
    setState(prev => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  };

  const SettingItem = ({ icon: Icon, label, value, onClick, color = 'text-gray-600' }: any) => (
    <button 
      onClick={onClick}
      className="w-full flex items-center justify-between p-4 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 last:border-0 active:bg-gray-50 dark:active:bg-gray-700 transition-colors"
    >
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg bg-gray-50 dark:bg-gray-900 ${color}`}>
          <Icon size={20} />
        </div>
        <div className="text-left">
          <p className="font-semibold text-sm">{label}</p>
          {value && <p className="text-xs text-gray-500">{value}</p>}
        </div>
      </div>
      <ChevronRight size={18} className="text-gray-300" />
    </button>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h1 className="text-2xl font-bold">Settings</h1>

      {/* Profile Section */}
      <section className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm">
        <div className="p-6 border-b border-gray-50 dark:border-gray-700">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Business Profile</h3>
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500">Business Name</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="flex-1 p-3 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-xl outline-none focus:border-emerald-500"
                />
                <button 
                  onClick={handleSaveName}
                  className="bg-emerald-600 text-white p-3 rounded-xl shadow-md active:scale-95 transition-all"
                >
                  <Save size={20} />
                </button>
              </div>
              {showSaved && <p className="text-[10px] text-emerald-600 font-bold animate-pulse">Name updated!</p>}
            </div>
          </div>
        </div>
        
        <SettingItem 
          icon={User} 
          label="Account Tier" 
          value="Free Version" 
          onClick={() => alert('Upgrade to Premium for multiple businesses!')}
          color="text-emerald-600"
        />
        <SettingItem 
          icon={ShieldCheck} 
          label="Security" 
          value="Local Storage Enabled" 
          onClick={() => {}} 
        />
      </section>

      {/* Preferences Section */}
      <section className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider p-6 pb-0">Preferences</h3>
        <SettingItem 
          icon={state.theme === 'light' ? Moon : Sun} 
          label="Display Theme" 
          value={state.theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'} 
          onClick={toggleTheme}
        />
        <SettingItem 
          icon={Bell} 
          label="Notifications" 
          value="Daily reminders: Off" 
          onClick={() => {}} 
        />
      </section>

      {/* Data Section */}
      <section className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider p-6 pb-0">Data & Privacy</h3>
        <SettingItem 
          icon={Database} 
          label="Export Data" 
          value="Download as CSV (Premium)" 
          onClick={() => alert('Premium feature coming soon!')} 
        />
        <button 
          onClick={clearAllData}
          className="w-full flex items-center gap-3 p-4 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
        >
          <div className="p-2 rounded-lg bg-red-50 dark:bg-red-900/20">
            <Trash2 size={20} />
          </div>
          <div className="text-left">
            <p className="font-semibold text-sm text-red-600">Delete All Data</p>
            <p className="text-xs text-red-400">Permanently clear this device</p>
          </div>
        </button>
      </section>

      <div className="text-center py-8">
        <p className="text-xs text-gray-400">CashPilot v1.0.0</p>
        <p className="text-[10px] text-gray-400 mt-1">Made for Small Businesses in Ghana 🇬🇭</p>
      </div>
    </div>
  );
};

export default SettingsView;
