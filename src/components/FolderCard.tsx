import React from 'react';
import * as Icons from 'lucide-react';
import { Folder } from '../types';

interface FolderCardProps {
  folder: Folder;
  onClick: (id: string) => void;
  id?: string;
}

export const FolderCard: React.FC<FolderCardProps> = ({ folder, onClick, id }) => {
  // Dynamically resolve icon from name
  const LucideIcon = (Icons as any)[folder.icon] || Icons.Folder;
  const completionRatio = folder.taskCount > 0 ? folder.completedCount / folder.taskCount : 0;
  const percentage = Math.round(completionRatio * 100);

  return (
    <div
      id={id || `folder-card-${folder.id}`}
      onClick={() => onClick(folder.id)}
      className="glass-panel p-6 rounded-[24px] bg-gradient-to-b from-[#181818] to-[#121212] border border-white/5 hover:border-[#6366F1]/40 active:scale-[0.98] transition-all duration-300 cursor-pointer group relative overflow-hidden flex flex-col justify-between min-h-[160px] shadow-lg"
    >
      {/* Dynamic color-themed decorative backdrop glow */}
      <div 
        className="absolute -right-12 -top-12 w-28 h-28 rounded-full blur-2xl opacity-[0.06] group-hover:opacity-[0.12] transition-opacity duration-300 pointer-events-none"
        style={{ backgroundColor: folder.color }}
      />

      <div className="flex justify-between items-start mb-4">
        {/* Dynamic Icon with themed background circle */}
        <div 
          className="w-12 h-12 rounded-[18px] flex items-center justify-center transition-all duration-300 group-hover:scale-105"
          style={{ 
            backgroundColor: `${folder.color}15`, 
            color: folder.color,
            boxShadow: `inset 0 0 10px ${folder.color}10`
          }}
        >
          <LucideIcon className="w-5.5 h-5.5 stroke-[2]" />
        </div>

        {/* Floating Capacity tag */}
        <span className="text-[10px] font-mono font-medium text-gray-500/80 tracking-wide">
          {percentage}% DONE
        </span>
      </div>

      <div>
        {/* Folder Label */}
        <h3 className="font-sans font-medium text-[16px] tracking-tight text-gray-100 mb-1 group-hover:text-[#6366F1] transition-colors">
          {folder.name}
        </h3>

        {/* Completion Info */}
        <p className="text-[11.5px] text-gray-400/70 flex items-center gap-1 font-light">
          <span>{folder.completedCount} of {folder.taskCount} objectives</span>
        </p>

        {/* Interactive Tonal Loading Line */}
        <div className="w-full h-[2.5px] bg-white/5 rounded-full mt-3.5 overflow-hidden">
          <div 
            className="h-full rounded-full transition-all duration-500"
            style={{ 
              width: `${percentage}%`,
              backgroundColor: folder.color,
              boxShadow: `0 0 6px ${folder.color}`
            }}
          />
        </div>
      </div>
    </div>
  );
};
