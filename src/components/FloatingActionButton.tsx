import React from 'react';
import { Plus } from 'lucide-react';

interface FloatingActionButtonProps {
  onClick: () => void;
  id?: string;
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({ onClick, id = 'fab' }) => {
  return (
    <button
      id={id}
      onClick={onClick}
      className="absolute bottom-[84px] right-6 z-30 w-14 h-14 bg-gradient-to-tr from-[#6366F1] to-[#4F46E5] rounded-[20px] flex items-center justify-center text-white cursor-pointer shadow-[0_12px_30px_rgba(79,70,229,0.4)] active:scale-95 hover:scale-105 transition-all duration-300 group border border-white/10"
      title="Establish Objective"
    >
      <Plus className="w-7 h-7 stroke-[2.5] group-hover:rotate-90 transition-transform duration-300" />
    </button>
  );
};
