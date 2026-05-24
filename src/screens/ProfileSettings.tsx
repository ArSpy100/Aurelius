import React, { useState } from 'react';
import { 
  User, 
  Settings, 
  Moon, 
  Bell, 
  Eye, 
  LogOut, 
  RefreshCw,
  Sparkles,
  ShieldAlert
} from 'lucide-react';

interface ProfileSettingsProps {
  userEmail: string;
  onLogout: () => void;
  onResetData: () => void;
  id?: string;
}

export const ProfileSettings: React.FC<ProfileSettingsProps> = ({
  userEmail,
  onLogout,
  onResetData,
  id = 'profile-settings'
}) => {
  const [ambientGlow, setAmbientGlow] = useState(true);
  const [alarmEnabled, setAlarmEnabled] = useState(false);
  const [strictFocus, setStrictFocus] = useState(true);

  // Dynamic user details
  const displayEmail = userEmail || 'practitioner@aurelius.dev';
  const displayCode = 'NODE-X359-SECURE';

  const handleResetClick = () => {
    if (confirm('Reset custom objectives to initial default slate?')) {
      onResetData();
    }
  };

  return (
    <div id={id} className="flex-1 flex flex-col h-full bg-[#0A0A0A] text-gray-200 select-none">
      
      {/* Top Header */}
      <header className="px-6 pt-6 pb-4">
        <span className="text-[10px] font-semibold text-indigo-400 tracking-widest block uppercase">
          PERSONAL HYPER-PARAMETERS
        </span>
        <h1 className="font-sans font-bold text-lg text-white">
          Sanctuary Settings
        </h1>
      </header>

      {/* Settings Scroll Core */}
      <div className="flex-1 overflow-y-auto px-6 pb-32 space-y-6">

        {/* User Card */}
        <div className="glass-panel p-5 bg-[#141414]/50 rounded-2xl border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-tr from-indigo-500 via-[#BF5AF2] to-secondary rounded-full flex items-center justify-center text-white font-mono font-bold shadow-md">
            AA
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white leading-tight">
              Aurelius Practitioner
            </h2>
            <p className="text-xs text-gray-400 font-mono mt-0.5 max-w-[190px] truncate">
              {displayEmail}
            </p>
            <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/10 text-gray-400 inline-block mt-1">
              {displayCode}
            </span>
          </div>
        </div>

        {/* Cognitive Parameters Toggles */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-0.5">
            COGNITIVE INTERACTION SETTINGS
          </h3>

          <div className="space-y-2">
            
            {/* Ambient glows toggle */}
            <div className="glass-panel p-4 bg-[#141414]/20 rounded-xl border border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#BF5AF2]/10 text-[#BF5AF2]">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white">Atmospheric Lighting</h4>
                  <p className="text-[10px] text-gray-500">Enable dynamic violet-indigo back-glow indicators</p>
                </div>
              </div>
              <button 
                onClick={() => setAmbientGlow(!ambientGlow)}
                className={`w-9 h-5 rounded-full relative transition-all duration-300 pointer-events-auto ${
                  ambientGlow ? 'bg-indigo-600' : 'bg-white/10'
                }`}
              >
                <span className={`absolute top-[3.5px] w-3 h-3 rounded-full transition-all duration-300 ${
                  ambientGlow ? 'left-[22px] bg-white' : 'left-[4px] bg-gray-500'
                }`} />
              </button>
            </div>

            {/* Strict mode toggle */}
            <div className="glass-panel p-4 bg-[#141414]/20 rounded-xl border border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-red-400/10 text-red-400">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white">Severe Focus Protocol</h4>
                  <p className="text-[10px] text-gray-500">Prevent interface switches during active timer waves</p>
                </div>
              </div>
              <button 
                onClick={() => setStrictFocus(!strictFocus)}
                className={`w-9 h-5 rounded-full relative transition-all duration-300 pointer-events-auto ${
                  strictFocus ? 'bg-indigo-600' : 'bg-white/10'
                }`}
              >
                <span className={`absolute top-[3.5px] w-3 h-3 rounded-full transition-all duration-300 ${
                  strictFocus ? 'left-[22px] bg-white' : 'left-[4px] bg-gray-500'
                }`} />
              </button>
            </div>

            {/* Focus alarms toggle */}
            <div className="glass-panel p-4 bg-[#141414]/20 rounded-xl border border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-400/10 text-blue-400">
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white">Temporal Alarms</h4>
                  <p className="text-[10px] text-gray-500">Receive audio chime upon completed focus intervals</p>
                </div>
              </div>
              <button 
                onClick={() => setAlarmEnabled(!alarmEnabled)}
                className={`w-9 h-5 rounded-full relative transition-all duration-300 pointer-events-auto ${
                  alarmEnabled ? 'bg-indigo-600' : 'bg-white/10'
                }`}
              >
                <span className={`absolute top-[3.5px] w-3 h-3 rounded-full transition-all duration-300 ${
                  alarmEnabled ? 'left-[22px] bg-white' : 'left-[4px] bg-gray-500'
                }`} />
              </button>
            </div>

          </div>
        </div>

        {/* Core Maintenance blocks */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-0.5">
            MAINTENANCE & SECURITY
          </h3>

          <div className="space-y-2">
            
            {/* Reset data */}
            <button
              onClick={handleResetClick}
              className="w-full text-left glass-panel p-4 bg-[#141414]/10 rounded-xl border border-white/5 flex items-center gap-3 hover:bg-white/5 active:scale-[0.99] transition-all cursor-pointer"
            >
              <div className="p-2 rounded-lg bg-orange-400/10 text-orange-400">
                <RefreshCw className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-white">Re-initialize Core State</h4>
                <p className="text-[10px] text-gray-500">Restores pre-loaded folders and defaults</p>
              </div>
            </button>

            {/* Logout button */}
            <button
              onClick={onLogout}
              className="w-full text-left glass-panel p-4 bg-[#141414]/10 rounded-xl border border-red-500/15 flex items-center gap-3 hover:bg-red-500/5 active:scale-[0.99] transition-all cursor-pointer"
            >
              <div className="p-2 rounded-lg bg-red-400/10 text-red-400">
                <LogOut className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-red-400">Seal secure archive tunnel</h4>
                <p className="text-[10px] text-red-400/60">Log out of the current email session node</p>
              </div>
            </button>

          </div>
        </div>

        {/* App Version Info */}
        <div className="text-center pt-8 text-gray-500 text-[10px]">
          <p className="font-mono">Aurelius Mobile Client SPA Sandbox v1.0.4</p>
          <p className="mt-1 font-mono text-[9px]">Tailwind Engine 4.1 • Expo Config Simulated</p>
        </div>

      </div>

    </div>
  );
};
