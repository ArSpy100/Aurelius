import React from 'react';
import { 
  Hourglass, 
  Layers, 
  CalendarDays, 
  Leaf 
} from 'lucide-react';
import { ScreenType } from '../types';

interface BottomNavigationProps {
  currentScreen: ScreenType;
  onScreenChange: (screen: ScreenType) => void;
  id?: string;
}

interface NavItem {
  id: ScreenType;
  label: string;
  icon: React.ComponentType<any>;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  currentScreen,
  onScreenChange,
  id = 'bottom-navigation'
}) => {
  const items: NavItem[] = [
    { id: 'Today', label: 'Deep Work', icon: Hourglass },
    { id: 'Folders', label: 'Archives', icon: Layers },
    { id: 'Calendar', label: 'Temporal', icon: CalendarDays },
    { id: 'Profile', label: 'Sanctuary', icon: Leaf },
  ];

  return (
    <div 
      id={id}
      className="absolute bottom-0 inset-x-0 z-40 bg-[#0A0A0A]/90 backdrop-blur-[24px] border-t border-white/5 px-4 pt-3 pb-3 flex justify-around items-center"
    >
      {/* Dynamic line indicator at the top of active button */}
      <div className="absolute inset-x-0 top-0 flex justify-around pointer-events-none">
        {items.map((item) => {
          const isActive = currentScreen === item.id || (item.id === 'Folders' && currentScreen === 'FolderDetail');
          return (
            <div key={item.id} className="w-16 flex justify-center">
              <div 
                className={`h-[2px] rounded-full transition-all duration-300 w-10 ${
                  isActive ? 'bg-[#6366F1] shadow-[0_0_10px_rgba(99,102,241,0.8)]' : 'bg-transparent'
                }`}
              />
            </div>
          );
        })}
      </div>

      {items.map((item) => {
        // Folders is active even if we are inside FolderDetail screen
        const isActive = currentScreen === item.id || (item.id === 'Folders' && currentScreen === 'FolderDetail');
        const Icon = item.icon;

        return (
          <button
            key={item.id}
            onClick={() => onScreenChange(item.id)}
            className="flex flex-col items-center justify-center py-1.5 px-3.5 rounded-2xl transition-all duration-300 relative group cursor-pointer"
          >
            {/* Hover / Active glow bulb background */}
            <div 
              className={`absolute inset-0 rounded-2xl transition-all duration-300 -z-10 ${
                isActive 
                  ? 'bg-[#6366F1]/8 scale-100' 
                  : 'bg-transparent scale-75 group-hover:bg-[#1A1A1A]/50'
              }`}
            />

            <Icon 
              className={`w-[19px] h-[19px] transition-all duration-300 ${
                isActive 
                  ? 'text-[#6366F1] scale-105 stroke-[2.2]' 
                  : 'text-gray-400/50 group-hover:text-gray-200 stroke-[1.8]'
              }`}
            />
            
            <span 
              className={`text-[9.5px] font-mono font-medium tracking-widest mt-1.5 transition-colors duration-300 uppercase ${
                isActive 
                  ? 'text-[#6366F1]' 
                  : 'text-gray-400/30 group-hover:text-gray-400/60'
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};
