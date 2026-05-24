import React from 'react';
import { ChevronLeft, ArrowLeft, Layers, Compass, BarChart } from 'lucide-react';
import { Task, Folder } from '../types';
import { TaskCard } from '../components/TaskCard';

interface FolderDetailViewProps {
  folder: Folder;
  tasks: Task[];
  onBack: () => void;
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onEditFolder?: (id: string) => void;
  id?: string;
}

export const FolderDetailView: React.FC<FolderDetailViewProps> = ({
  folder,
  tasks,
  onBack,
  onToggleComplete,
  onDeleteTask,
  onEditFolder,
  id = 'folder-detail-view'
}) => {
  // Filter tasks belonging strictly to this folder
  const folderTasks = tasks.filter((t) => t.folderId === folder.id);
  const completedCount = folderTasks.filter((t) => t.completed).length;
  const ratio = folderTasks.length > 0 ? completedCount / folderTasks.length : 0;
  const percentage = Math.round(ratio * 100);

  return (
    <div id={id} className="flex-1 flex flex-col h-full bg-[#0A0A0A] text-on-background select-none">
      
      {/* Top Header Row */}
      <header className="px-6 pt-6 pb-4 flex items-center justify-between border-b border-white/5 bg-[#0A0A0A] z-40">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#6366F1]" />
          <span>DIRECTORY</span>
        </button>

        <div className="flex items-center gap-1.5">
          {/* Small Active folder tag pill */}
          <span 
            className="px-3 py-1 rounded-full text-[9px] font-mono tracking-widest uppercase font-semibold border border-white/5"
            style={{ backgroundColor: `${folder.color}15`, color: folder.color }}
          >
            Active Subsystem
          </span>

          {onEditFolder && (
            <button
              onClick={() => onEditFolder(folder.id)}
              className="px-2.5 py-1 rounded-full bg-[#141414] hover:bg-[#1E1E22] border border-white/5 text-[9px] font-mono tracking-wider font-semibold text-gray-400 hover:text-white transition-colors cursor-pointer"
              title="Modify Subsystem Parameters"
            >
              Modify
            </button>
          )}
        </div>
      </header>

      {/* Main Container Core */}
      <div className="flex-1 overflow-y-auto px-6 pb-32 space-y-6 pt-4">
        
        {/* Title Context */}
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/5"
              style={{ backgroundColor: `${folder.color}15`, color: folder.color }}
            >
              <Layers className="w-5 h-5" />
            </div>
            <h1 className="font-sans font-bold text-xl text-white tracking-tight leading-tight">
              {folder.name}
            </h1>
          </div>
          <p className="text-xs text-gray-400 font-light leading-relaxed">
            Focused workspace for tracking, managing, and resolving objectives related to your {folder.name} directory.
          </p>
        </div>

        {/* Category Performance Card */}
        <div 
          className="glass-panel p-5.5 bg-gradient-to-b from-[#141414] to-[#121212]/95 rounded-[24px] border transition-all duration-300 shadow-xl"
          style={{ borderColor: `${folder.color}25` }}
        >
          <div className="flex justify-between items-center mb-2.5">
            <span className="text-[9px] font-mono font-bold text-gray-500/80 tracking-widest uppercase">
              SUBSYSTEM RESOLUTION
            </span>
            <span className="text-xs font-mono font-bold" style={{ color: folder.color }}>
              {completedCount} / {folderTasks.length} Imperatives
            </span>
          </div>

          {/* Thin Glowing color-coded ProgressBar */}
          <div className="w-full h-[3px] bg-white/5 rounded-full overflow-hidden relative">
            <div 
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{ 
                width: `${percentage}%`,
                backgroundColor: folder.color,
                boxShadow: `0 0 10px ${folder.color}`
              }}
            />
          </div>

          <div className="flex justify-between items-center mt-3 text-[11px] text-gray-400/50 font-medium">
            <span>Throughput Rate</span>
            <span className="font-mono text-gray-200">{percentage}% Efficiency</span>
          </div>
        </div>

        {/* Folder Objectives checklist */}
        <div className="space-y-3.5">
          <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#a855f7] ml-0.5">
            LOCAL TARGETS ({folderTasks.length})
          </h3>

          <div className="space-y-3">
            {folderTasks.length > 0 ? (
              folderTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  folderName={folder.name}
                  folderColor={folder.color}
                  onToggleComplete={onToggleComplete}
                  onDelete={onDeleteTask}
                />
              ))
            ) : (
              <div className="text-center py-12 px-6 glass-panel rounded-[22px] border border-dashed border-white/10 bg-[#141414]/20">
                <p className="text-xs font-semibold text-gray-400/70">
                  No objectives logged within this sub-system yet.
                </p>
                <p className="text-[10px] text-[#a855f7]/80 mt-2 font-mono uppercase tracking-wider">
                  Tap the + trigger to establish an objective for {folder.name}.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Helpful Tips summary */}
        <div className="p-4.5 rounded-[20px] bg-[#141414]/50 border border-white/5 text-[11px] text-gray-400 font-light leading-relaxed font-sans">
          <strong>Protocol Tip</strong>: Focus exclusively on one system archive per three-hour block to ensure deep cognitive integration. Multitasking between systems degrades performance by up to 40%.
        </div>

      </div>

    </div>
  );
};
