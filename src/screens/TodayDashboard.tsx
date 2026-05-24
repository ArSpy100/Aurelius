import React, { useState } from 'react';
import { 
  Compass, 
  Hourglass, 
  Settings, 
  Filter, 
  CheckCircle, 
  Play, 
  CalendarDays,
  Sparkles,
  Zap
} from 'lucide-react';
import { Task, Folder } from '../types';
import { TaskCard } from '../components/TaskCard';
import { ProgressBar } from '../components/ProgressBar';

interface TodayDashboardProps {
  tasks: Task[];
  folders: Folder[];
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onNavigateToSettings: () => void;
  onNavigateToFolders: () => void;
  id?: string;
}

export const TodayDashboard: React.FC<TodayDashboardProps> = ({
  tasks,
  folders,
  onToggleComplete,
  onDeleteTask,
  onNavigateToSettings,
  onNavigateToFolders,
  id = 'today-dashboard'
}) => {
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [activePlayId, setActivePlayId] = useState<string | null>(null);
  const [sessionTime, setSessionTime] = useState<number | null>(null);

  // Filter tasks belonging strictly to today
  // Let's filter mock tasks (we assume non-completed are urgent/today)
  const todayTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    if (filter === 'pending') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const getFolderDetails = (folderId: string) => {
    const folder = folders.find(f => f.id === folderId);
    return {
      name: folder ? folder.name : 'Unknown System',
      color: folder ? folder.color : '#8E8E93',
    };
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progressRatio = tasks.length > 0 ? completedCount / tasks.length : 0;

  // Simulate a countdown focus session
  const triggerFocusTimer = (taskId: string, originalDuration: number) => {
    if (activePlayId === taskId) {
      // Clear
      setActivePlayId(null);
      setSessionTime(null);
    } else {
      setActivePlayId(taskId);
      setSessionTime(originalDuration);
    }
  };

  return (
    <div id={id} className="flex-1 flex flex-col h-full bg-[#0A0A0A] text-gray-200 select-none">
      
      {/* Top Bar Navigation */}
      <header className="flex justify-between items-center px-6 pt-6 pb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary-container to-[#BF5AF2] flex items-center justify-center shadow-lg">
            <Sparkles className="w-4 h-4 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="font-sans font-bold text-base tracking-tight text-white leading-tight">
              AURELIUS
            </h1>
            <span className="text-[10px] font-mono tracking-wider text-gray-500 block">
              COGNITIVE STILLNESS
            </span>
          </div>
        </div>

        <button 
          onClick={onNavigateToSettings}
          className="p-2 bg-[#141414] rounded-full border border-white/5 hover:border-indigo-500/20 hover:bg-[#1E1E22] text-gray-400 hover:text-white transition-all cursor-pointer"
        >
          <Settings className="w-4 h-4" />
        </button>
      </header>

      {/* Main Container Core */}
      <div className="flex-1 overflow-y-auto px-6 pb-32 space-y-6">
        
        {/* Welcome Block */}
        <div className="space-y-1">
          <span className="text-[10px] font-mono text-[#a855f7] font-semibold tracking-widest uppercase">
            SATURDAY, 20:10 UTC
          </span>
          <h2 className="text-2xl font-bold font-sans text-white tracking-tight">
            Greetings, Practitioner
          </h2>
          <p className="text-xs text-gray-400 font-light leading-relaxed">
            Your attention is your most precious asset. Deploy it selectively.
          </p>
        </div>

        {/* Capacity Progress metric */}
        <div className="glass-panel p-5.5 bg-[#141414]/90 rounded-[24px] border border-white/5 relative overflow-hidden">
          {/* Subtle glowing accent background */}
          <div className="absolute right-0 top-0 w-32 h-32 bg-[#6366F1]/5 rounded-full blur-3xl pointer-events-none" />
          
          <ProgressBar progress={progressRatio} />
          
          <div className="grid grid-cols-2 gap-4 mt-5 pt-4.5 border-t border-white/5">
            <div>
              <span className="text-[9px] text-gray-400/50 block uppercase tracking-widest font-mono font-medium">
                COMPLETED
              </span>
              <span className="text-sm font-mono font-semibold text-gray-100 mt-0.5 block">
                {completedCount} <span className="text-gray-500 font-normal text-xs">/ {tasks.length} Goals</span>
              </span>
            </div>
            <div>
              <span className="text-[9px] text-gray-400/50 block uppercase tracking-widest font-mono font-medium">
                ACTIVE FOCUS TIME
              </span>
              <span className="text-sm font-mono font-semibold text-[#6366F1] mt-0.5 block">
                {tasks.filter(t => !t.completed).reduce((acc, t) => acc + t.duration, 0)} <span className="text-gray-500 font-normal text-xs">mins</span>
              </span>
            </div>
          </div>
        </div>

        {/* Deep Work Active Session Widget */}
        {activePlayId && (
          <div className="bg-gradient-to-r from-primary-container/15 via-[#BF5AF2]/10 to-transparent p-4 rounded-2xl border border-primary-container/40 animate-pulse flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-secondary" />
              <div>
                <span className="text-[9px] font-bold text-secondary tracking-widest block uppercase">
                  DEEP WORK WAVE ACTIVE
                </span>
                <span className="text-xs font-medium text-white line-clamp-1 max-w-[180px]">
                  {tasks.find(t => t.id === activePlayId)?.title}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-xl border border-outline-variant/20">
              <span className="text-[11px] font-mono font-bold text-white tracking-widest">
                {sessionTime}m
              </span>
              <button 
                onClick={() => setActivePlayId(null)}
                className="text-[9px] font-bold text-red-400 hover:text-red-300 ml-1.5"
              >
                Abort
              </button>
            </div>
          </div>
        )}

        {/* Filters and Title Column */}
        <div className="flex justify-between items-center pt-2">
          <h3 className="font-sans font-medium text-[13px] uppercase tracking-wider text-gray-400 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-[#6366F1]" />
            Today's Imperatives
          </h3>

          <div className="flex bg-[#121212] rounded-full p-1 border border-white/5 scale-95 origin-right">
            {(['all', 'pending', 'completed'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setFilter(mode)}
                className={`px-3 py-1 rounded-full text-[10px] font-semibold tracking-wide transition-all uppercase cursor-pointer ${
                  filter === mode
                    ? 'bg-[#6366F1] text-white shadow-[0_2px_10px_rgba(99,102,241,0.3)] font-bold'
                    : 'text-gray-400/50 hover:text-gray-200'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {/* Tasks Stack */}
        <div className="space-y-3">
          {todayTasks.length > 0 ? (
            todayTasks.map((task) => {
              const details = getFolderDetails(task.folderId);
              return (
                <div key={task.id} className="relative group/wrapper">
                  <TaskCard
                    task={task}
                    folderName={details.name}
                    folderColor={details.color}
                    onToggleComplete={onToggleComplete}
                    onDelete={onDeleteTask}
                  />
                  
                  {/* Focus Action Play trigger absolute layout preview */}
                  {!task.completed && (
                    <button
                      onClick={() => triggerFocusTimer(task.id, task.duration)}
                      className={`absolute left-[-2px] top-1/2 -translate-y-1/2 -translate-x-full pr-3 pl-1 py-2 rounded-r-xl transition-all duration-300 pointer-events-auto hidden md:flex items-center justify-center ${
                        activePlayId === task.id
                          ? 'bg-red-500/10 text-red-400 border border-red-500/20 shadow-lg'
                          : 'bg-primary-container/10 hover:bg-primary-container/20 text-primary border border-primary-container/25'
                      }`}
                      title={activePlayId === task.id ? 'Cancel focus wave' : 'Trigger deep work countdown'}
                    >
                      <Play className={`w-3.5 h-3.5 ${activePlayId === task.id ? 'animate-spin' : ''}`} />
                    </button>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-10 px-4 glass-panel bg-[#0a0a0c]/40 rounded-2xl border border-dashed border-white/5">
              <div className="w-10 h-10 rounded-full bg-[#141414] inline-flex items-center justify-center text-gray-500 mb-3">
                <CheckCircle className="w-5 h-5" />
              </div>
              <p className="text-xs font-medium text-gray-400">
                Cognitive space clear. No active imperatives matching filter state.
              </p>
            </div>
          )}
        </div>

        {/* Small quick link back to systems archive */}
        <div className="pt-4 text-center">
          <button 
            onClick={onNavigateToFolders}
            className="text-[11px] font-mono tracking-wider font-semibold text-[#BF5AF2]/80 hover:text-[#BF5AF2] transition-colors cursor-pointer-link inline-flex items-center gap-1.5"
          >
            Review all Archive Systems
            <span className="text-xs">→</span>
          </button>
        </div>

      </div>

    </div>
  );
};
