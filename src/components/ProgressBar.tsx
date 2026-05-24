import React from 'react';

interface ProgressBarProps {
  progress: number; // 0 to 1
  id?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ progress, id = 'progress-bar' }) => {
  const percentage = Math.min(Math.max(Math.round(progress * 100), 0), 100);

  return (
    <div id={id} className="w-full">
      <div className="flex justify-between items-center mb-1.5 px-0.5">
        <span className="text-[10px] font-semibold text-gray-400 tracking-wider">
          SYSTEM CAPACITY
        </span>
        <span className="text-[11px] font-mono font-medium text-primary">
          {percentage}%
        </span>
      </div>
      <div className="w-full h-[3px] bg-outline-variant/20 rounded-full overflow-hidden relative">
        <div 
          className="h-full bg-gradient-to-r from-primary-container via-secondary to-primary rounded-full transition-all duration-500 ease-out shadow-[0_0_8px_rgba(94,92,230,0.8)]"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
