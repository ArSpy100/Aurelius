import React, { useState } from 'react';
import { Layers, Database, Sparkles, FolderClosed, Plus } from 'lucide-react';
import { Folder } from '../types';
import { FolderCard } from '../components/FolderCard';

interface FolderSystemsViewProps {
  folders: Folder[];
  onFolderSelect: (id: string) => void;
  onAddFolder?: () => void;
  id?: string;
}

export const FolderSystemsView: React.FC<FolderSystemsViewProps> = ({
  folders,
  onFolderSelect,
  onAddFolder,
  id = 'folder-systems-view'
}) => {
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const totalTasks = folders.reduce((sum, f) => sum + f.taskCount, 0);
  const totalCompleted = folders.reduce((sum, f) => sum + f.completedCount, 0);

  const handleCreateSystemClick = () => {
    if (onAddFolder) {
      onAddFolder();
    } else {
      setInfoMessage("Registry Locked • New archives available in upcoming cloud-tier release.");
      setTimeout(() => {
        setInfoMessage(null);
      }, 4000);
    }
  };

  return (
    <div id={id} className="flex-1 flex flex-col h-full bg-[#0A0A0A] text-on-background select-none relative">
      
      {/* Elegantly styled floating non-blocking notification banner */}
      {infoMessage && (
        <div className="absolute top-4 inset-x-6 z-50 bg-[#141414]/95 border border-white/5 shadow-[0_12px_35px_rgba(0,0,0,0.8)] px-4 py-3 rounded-2xl flex items-center justify-center text-center animate-in fade-in slide-in-from-top duration-300">
          <span className="text-[11px] font-mono tracking-wide text-gray-300">
            {infoMessage}
          </span>
        </div>
      )}

      {/* Top Header */}
      <header className="px-6 pt-6 pb-4 flex justify-between items-center bg-[#0A0A0A] z-40">
        <div>
          <span className="text-[9px] font-mono font-semibold text-[#6366F1] tracking-widest block uppercase">
            ARCHIVE REGISTRY
          </span>
          <h1 className="font-sans font-bold text-lg text-white font-sans">
            System Archives
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-[#141414] border border-white/5 px-3.5 py-1.5 rounded-full select-none">
            <Database className="w-3.5 h-3.5 text-[#a855f7]" />
            <span className="text-xs font-mono font-medium text-gray-200 tracking-wider">
              {folders.length} Nodes
            </span>
          </div>
          
          {onAddFolder && (
            <button
              onClick={onAddFolder}
              className="p-1.5 bg-[#6366F1] hover:bg-[#4f46e5] text-white rounded-full transition-all cursor-pointer flex items-center justify-center hover:scale-105"
              title="Add Archive System"
            >
              <Plus className="w-4 h-4 text-white stroke-[3.5]" />
            </button>
          )}
        </div>
      </header>

      {/* Main Core Content Scrollarea */}
      <div className="flex-1 overflow-y-auto px-6 pb-32 space-y-6">
        
        {/* Intro */}
        <div className="space-y-1">
          <p className="text-xs text-gray-400 font-light leading-relaxed">
            Every file, challenge, or concept belongs to a dedicated System Archive. Keep your systems mutually exclusive and collectively exhaustive.
          </p>
        </div>

        {/* Global archive performance banner */}
        <div className="glass-panel p-5.5 bg-gradient-to-tr from-[#141414] to-[#121212]/95 rounded-[24px] border border-white/5 flex items-center justify-between shadow-xl">
          <div className="space-y-1.5 pr-4">
            <span className="text-[9px] font-mono font-bold text-gray-500/50 tracking-widest uppercase block">
              AGGREGATED CAPACITY
            </span>
            <p className="text-sm font-semibold text-gray-200">
              {totalCompleted} of {totalTasks} directives solved
            </p>
            <p className="text-[9px] text-[#a855f7]/80 font-mono tracking-wide uppercase">
              SYSTEM LEVEL: COMPACT
            </p>
          </div>

          <div className="relative w-14 h-14 rounded-full flex items-center justify-center p-1 bg-[#101010] border border-white/5 font-mono text-[12px] font-semibold text-emerald-400">
            {totalTasks > 0 ? Math.round((totalCompleted / totalTasks) * 100) : 0}%
            <div className="absolute inset-x-0 inset-y-0 rounded-full border border-[#6366F1]/40 opacity-40 animate-pulse pointer-events-none" />
          </div>
        </div>

        {/* Categories Grid list */}
        <div className="space-y-3.5">
          <h3 className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 flex items-center gap-1.5 ml-0.5">
            <Layers className="w-3.5 h-3.5 text-[#6366F1]" />
            Active Sub-Systems
          </h3>

          <div className="grid grid-cols-2 gap-4">
            {folders.map((folder) => (
              <FolderCard
                key={folder.id}
                folder={folder}
                onClick={onFolderSelect}
              />
            ))}
          </div>
        </div>

        {/* Quick info quote */}
        <div className="p-5 rounded-[22px] border border-dashed border-white/5 text-center text-gray-400 text-[11px] font-sans flex flex-col items-center justify-center gap-1.5 bg-[#141414]/20">
          <FolderClosed className="w-5 h-5 opacity-40 text-[#6366F1]" />
          <span>Need to divide your mental space?</span>
          <button 
            type="button"
            onClick={handleCreateSystemClick} 
            className="text-xs font-semibold text-white underline hover:text-[#6366F1] cursor-pointer mt-1"
          >
            Create New Archive System
          </button>
        </div>

      </div>

    </div>
  );
};
